import os, time, threading, logging, io, wave
import numpy as np
from fastapi import FastAPI, Request, HTTPException
from faster_whisper import WhisperModel
from faster_whisper.audio import decode_audio
from starlette.concurrency import run_in_threadpool
MODEL=os.getenv('GALA_WHISPER_MODEL','small')
DEVICE=os.getenv('GALA_WHISPER_DEVICE','cpu')
COMPUTE=os.getenv('GALA_WHISPER_COMPUTE_TYPE','int8')
LIMIT=10*1024*1024
app=FastAPI(); model=None; lock=threading.Lock()
log=logging.getLogger('uvicorn.error')
def load():
    global model
    if model is None: model=WhisperModel(MODEL,device=DEVICE,compute_type=COMPUTE,local_files_only=True)
    return model
@app.get('/health')
def health(): return {'ready':model is not None,'model':MODEL,'device':DEVICE,'version':'0.25'}
@app.on_event('startup')
def startup(): load()
def transcribe(data,language,reference=""):
    if not lock.acquire(blocking=False): raise HTTPException(429,'Speech engine busy')
    try:
        start=time.monotonic()
        try:
            if data[:4]==b'RIFF' and data[8:12]==b'WAVE':
                with wave.open(io.BytesIO(data),'rb') as wav:
                    if (wav.getnchannels(),wav.getsampwidth(),wav.getframerate())==(1,2,16000):
                        audio=np.frombuffer(wav.readframes(wav.getnframes()),dtype='<i2').astype(np.float32)/32768.0
                    else: audio=decode_audio(io.BytesIO(data),sampling_rate=16000)
            else: audio=decode_audio(io.BytesIO(data),sampling_rate=16000)
        except Exception:
            log.exception('Audio decoding failed (%d bytes)',len(data)); raise HTTPException(422,'Audio decoding failed. Try a WAV file or a new recording.')
        duration=len(audio)/16000
        if not len(audio) or duration>120: raise HTTPException(422,'Audio must be between 0 and 120 seconds')
        rms=float(np.sqrt(np.mean(audio**2)))
        if rms<0.0001: return {'text':'','language':language,'duration':duration,'processingMs':0,'words':[],'rms':rms}
        try:
            segments,info=load().transcribe(audio,language=None if language=='auto' else language,vad_filter=True,beam_size=3,word_timestamps=True)
            segments=list(segments)
        except Exception:
            log.exception('Whisper inference failed'); raise HTTPException(422,'Whisper inference failed. Check speech server logs.')
        words=[{'word':w.word.strip(),'start':w.start,'end':w.end,'confidence':w.probability} for s in segments for w in (s.words or []) if w.start is not None and w.end is not None]
        acoustic=None; acousticError=None
        if reference and (language!='en' or duration>30):
            acousticError='Phoneme feedback requires English and audio up to 30 seconds.'
        if reference and language=='en' and duration<=30:
            try:
                from phones import analyze
                acoustic=analyze(audio,reference)
            except Exception:
                log.exception('Phoneme analysis unavailable'); acousticError='Phoneme engine unavailable. Check optional model setup and server logs.'
        return {'acoustic':acoustic,'acousticError':acousticError,'text':' '.join(s.text.strip() for s in segments).strip(),'language':info.language,'duration':duration,'processingMs':round((time.monotonic()-start)*1000),'words':words,'rms':rms}
    finally: lock.release()
@app.post('/transcribe')
async def recognize(request:Request,language:str='auto',reference:str=''):
    if language!='auto' and (len(language)!=2 or not language.isascii() or not language.isalpha()): raise HTTPException(400,'Invalid language')
    if len(reference)>500: raise HTTPException(400,'Reference too long')
    data=bytearray()
    async for chunk in request.stream():
        data.extend(chunk)
        if len(data)>LIMIT: raise HTTPException(413,'Audio too large')
    if not data: raise HTTPException(400,'Empty audio')
    return await run_in_threadpool(transcribe,bytes(data),language,reference)

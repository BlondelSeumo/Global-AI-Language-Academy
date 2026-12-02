import os, tempfile, time, threading
from pathlib import Path
from fastapi import FastAPI, Request, HTTPException
from faster_whisper import WhisperModel
from starlette.concurrency import run_in_threadpool

MODEL = os.getenv('GALA_WHISPER_MODEL', 'small')
DEVICE = os.getenv('GALA_WHISPER_DEVICE', 'cpu')
COMPUTE = os.getenv('GALA_WHISPER_COMPUTE_TYPE', 'int8')
LIMIT = 10 * 1024 * 1024
app = FastAPI()
model = None
lock = threading.Lock()

def load():
    global model
    if model is None:
        model = WhisperModel(MODEL, device=DEVICE, compute_type=COMPUTE, local_files_only=True)
    return model

@app.get('/health')
def health():
    return {'ready': model is not None, 'model': MODEL, 'device': DEVICE}

@app.on_event('startup')
def startup():
    load()

def transcribe(data, language):
    if not lock.acquire(blocking=False):
        raise HTTPException(429, 'Speech engine busy')
    path = None
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix='.audio') as f:
            path = f.name
            f.write(data)
        start = time.monotonic()
        segments, info = load().transcribe(path, language=None if language == 'auto' else language, vad_filter=True, beam_size=3)
        text = ' '.join(s.text.strip() for s in segments).strip()
        return {'text': text, 'language': info.language, 'duration': info.duration, 'processingMs': round((time.monotonic()-start)*1000)}
    finally:
        if path: Path(path).unlink(missing_ok=True)
        lock.release()

@app.post('/transcribe')
async def recognize(request: Request, language: str = 'auto'):
    if language != 'auto' and (len(language)!=2 or not language.isascii() or not language.isalpha()):
        raise HTTPException(400, 'Invalid language')
    data = bytearray()
    async for chunk in request.stream():
        data.extend(chunk)
        if len(data)>LIMIT: raise HTTPException(413, 'Audio too large')
    if not data: raise HTTPException(400, 'Empty audio')
    try: return await run_in_threadpool(transcribe, data, language)
    except HTTPException: raise
    except Exception: raise HTTPException(422, 'Unable to decode or transcribe audio')

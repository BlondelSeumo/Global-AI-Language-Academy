# v0.17 upgrade
Preserve .env, database and speech/.venv. Stop services, overlay source, run npm install, npm test, npm run build. Restart API, frontend and Whisper as in v0.16. No database migration.
Browser recognition is the default; select Local Whisper for acoustic feedback. Keep automatic language detection unchecked for target-language exercises. English-only experimental phoneme comparison uses independent Wav2Vec2 CTC audio recognition and eSpeak reference IPA, aligned by edit distance, not forced acoustic alignment or a calibrated pronunciation score. Other languages retain transcription and fluency metrics.
Optional setup (Python 3.12 environment):

```powershell
.\speech\.venv\Scripts\python.exe -m pip install -r speech\requirements-phonemes.txt
```
Install eSpeak NG 64-bit from https://github.com/espeak-ng/espeak-ng/releases and set GALA_ESPEAK_LIBRARY to the actual installed libespeak-ng.dll path if not automatically found. Download the model once:

```powershell
.\speech\.venv\Scripts\python.exe -c "from transformers import Wav2Vec2FeatureExtractor,Wav2Vec2PhonemeCTCTokenizer,Wav2Vec2ForCTC; n='facebook/wav2vec2-lv-60-espeak-cv-ft'; Wav2Vec2FeatureExtractor.from_pretrained(n); Wav2Vec2PhonemeCTCTokenizer.from_pretrained(n); Wav2Vec2ForCTC.from_pretrained(n)"
```
Restart speech service. In Voice Studio choose English, Local Whisper, enable experimental phoneme feedback, record up to 30 seconds and transcribe. If optional engine fails, transcription remains available and server logs show details. Compare deliberate sound substitutions and normal speech before relying on results. CPU inference may be slow. Model integration and Windows DLL loading require UAT.

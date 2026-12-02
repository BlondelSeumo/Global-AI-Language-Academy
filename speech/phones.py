"""Experimental English phoneme recognition; no calibrated pronunciation score."""
import os, re
import numpy as np
_engine = None

def align(expected, observed):
    n,m=len(expected),len(observed)
    d=[[0]*(m+1) for _ in range(n+1)]
    for i in range(n+1): d[i][0]=i
    for j in range(m+1): d[0][j]=j
    for i in range(1,n+1):
        for j in range(1,m+1): d[i][j]=min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(expected[i-1]!=observed[j-1]))
    rows=[]; i,j=n,m
    while i or j:
        if i and j and d[i][j]==d[i-1][j-1]+(expected[i-1]!=observed[j-1]):
            rows.append(dict(expected=expected[i-1],heard=observed[j-1],status='match' if expected[i-1]==observed[j-1] else 'different')); i-=1;j-=1
        elif i and d[i][j]==d[i-1][j]+1:
            rows.append(dict(expected=expected[i-1],heard='',status='missing'));i-=1
        else:
            rows.append(dict(expected='',heard=observed[j-1],status='extra'));j-=1
    return list(reversed(rows))

def analyze(audio, reference):
    global _engine
    import torch
    from transformers import Wav2Vec2ForCTC, Wav2Vec2PhonemeCTCTokenizer, Wav2Vec2FeatureExtractor
    from phonemizer import phonemize
    from phonemizer.separator import Separator
    from phonemizer.backend.espeak.wrapper import EspeakWrapper
    if os.getenv('GALA_ESPEAK_LIBRARY'): EspeakWrapper.set_library(os.environ['GALA_ESPEAK_LIBRARY'])
    if _engine is None:
        name='facebook/wav2vec2-lv-60-espeak-cv-ft'
        _engine=(Wav2Vec2FeatureExtractor.from_pretrained(name,local_files_only=True),Wav2Vec2PhonemeCTCTokenizer.from_pretrained(name,local_files_only=True),Wav2Vec2ForCTC.from_pretrained(name,local_files_only=True).eval())
    feature,tokenizer,model=_engine
    expected=phonemize(reference,language='en-us',backend='espeak',separator=Separator(phone=' ',word=' | '),strip=True,with_stress=False).replace('|',' ').split()
    if not expected: raise ValueError('No reference phonemes')
    inputs=feature(audio,sampling_rate=16000,return_tensors='pt')
    with torch.inference_mode(): ids=model(**inputs).logits.argmax(-1)[0].tolist()
    heard=tokenizer.decode(ids,skip_special_tokens=True).split()
    return {'expected':expected,'heard':heard,'alignment':align(expected,heard),'model':'wav2vec2 phoneme CTC','language':'en'}

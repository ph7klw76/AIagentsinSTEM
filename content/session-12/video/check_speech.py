"""Independent intelligibility spot-check of already encoded proof and organization passages.

Run in an environment with faster-whisper==1.2.1 and a local base model snapshot.
Recognition is a diagnostic; the canonical captions come from measured speech takes.
"""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import numpy as np
from faster_whisper import WhisperModel

def main():
    p=argparse.ArgumentParser()
    p.add_argument('--ffmpeg',required=True)
    p.add_argument('--models',type=Path,required=True)
    p.add_argument('--out',type=Path,required=True)
    args=p.parse_args()
    mp4=args.out/'session12.mp4'
    ch={c['id']:c for c in json.loads((args.out/'chapters.json').read_text(encoding='utf8'))}
    model=WhisperModel(str(args.models),device='cpu',compute_type='int8',cpu_threads=3)
    checks=[]
    for key,i in [('information',2),('exact-rank',1),('exact-rank',5),('guards',2),('guards',4),('prompts',4)]:
        cue=ch[key]['cues'][i]
        start=cue['start']
        pcm=subprocess.check_output([args.ffmpeg,'-v','error','-ss',str(start),'-i',str(mp4),'-t',
            str(cue['end']-start),'-f','f32le','-ar','16000','-ac','1','-'])
        segments,_=model.transcribe(np.frombuffer(pcm,dtype='<f4'),language='en',beam_size=3)
        heard=' '.join(x.text.strip() for x in segments)
        checks.append({'chapter':key,'start':start,'expected':cue['text'],'recognizer':heard})
        print(key,start,heard,flush=True)
    record={'mp4SHA256':hashlib.sha256(mp4.read_bytes()).hexdigest(),'engine':'faster-whisper 1.2.1 CPU int8',
            'model':'Systran/faster-whisper-base','snapshot':args.models.name,'checks':checks}
    (Path(__file__).parent/'speech-check.json').write_text(json.dumps(record,indent=2)+'\n',encoding='utf8')

if __name__=='__main__':
    main()

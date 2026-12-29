import json,subprocess
at=dict(night=.3,mess=4.5,one=10.1,teach=13.0,absent=21.0,belt=27.2,fees=31.7,parents=37.6,end=40.6); L=json.load(open('film/voice/lines.json'))
a=[];f=[]
for i,l in enumerate(L): a+=['-i',f"film/voice/{l['id']}.mp3"]; f.append(f"[{i}]adelay={int(at[l['id']]*1000)}:all=1[a{i}]")
subprocess.run(['ffmpeg','-y','-v','error',*a,'-filter_complex',';'.join(f)+';'+''.join(f'[a{i}]' for i in range(len(L)))+f'amix=inputs={len(L)}:normalize=0,apad=whole_dur=45.4[o]','-map','[o]','-ar','48000','-ac','2','film/voice.wav'],check=True)
E=[(2.55,'whoosh',.4),(4.7,'sub_drop',.5),(6.4,'sub_drop',.5),(9.8,'whoosh',.55),(10.65,'pop',.4),(11.45,'chime',.45),(12.95,'whoosh',.35),(15.0,'pop',.35),(15.8,'pop',.4),(16.6,'pop',.4),(17.32,'pop',.4),(20.8,'whoosh',.35),(22.1,'click',.6),(23.75,'chime',.4),(27.0,'whoosh',.35),(30.55,'chime',.5),(31.5,'whoosh',.35),(37.4,'whoosh',.35),(38.45,'pop',.3),(40.5,'whoosh',.4),(40.85,'chime',.45)]
E+=[(2.7+i*.25,'paper_flip',.22) for i in range(6)]+[(7.75,'data_tick',.4),(8.0,'pop',.35),(8.4,'pop',.35),(8.8,'pop',.35)]+[(28+i*.36,'click',.5) for i in range(4)]+[(32.7+i*.12,'paper_flip',.25) for i in range(10)]+[(35.9+i*.13,'pop',.35) for i in range(3)]
json.dump([dict(t=t,sfx=s,gain=g) for t,s,g in sorted(E)],open('film/events.json','w'))
def ts(x): return f"00:00:{x:06.3f}"
ends=dict(night=4.4,mess=9.7,one=12.0,teach=20.3,absent=26.6,belt=31.1,fees=37.2,parents=40.2,end=44.6)
open('film/captions.vtt','w',encoding='utf8',newline='\n').write('WEBVTT\n\n'+'\n\n'.join(f"{ts(at[l['id']])} --> {ts(ends[l['id']])}\n{l['text'].replace(chr(39),chr(8217))}" for l in L)+'\n')

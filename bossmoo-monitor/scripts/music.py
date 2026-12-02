# Synthesizes a light lo-fi backing track (100 BPM, 30 s) so the clip has no licensing issues.
import numpy as np, wave, sys
sr=44100; bpm=100; beat=60/bpm; dur=30.5
t=np.arange(int(sr*dur))/sr; out=np.zeros_like(t)
def note(f): return 440*2**((f-69)/12)
chords=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]]
bar=beat*4
for b in range(int(dur/bar)+1):
    ch=chords[b%4]; s=b*bar
    for m in ch:
        for k,(off,ln) in enumerate([(0,1.6),(2,1.6)]):
            st=s+off*beat; idx=(t>=st)&(t<st+ln)
            tt=t[idx]-st
            env=np.minimum(tt/0.02,1)*np.exp(-tt*1.8)
            f=note(m)
            out[idx]+=0.05*env*(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt))
    bass=note(ch[0]-24)
    for off in [0,2.5]:
        st=s+off*beat; idx=(t>=st)&(t<st+1.2); tt=t[idx]-st
        out[idx]+=0.12*np.exp(-tt*3)*np.sin(2*np.pi*bass*tt)
nb=int(dur/beat)+1
rng=np.random.default_rng(1)
for i in range(nb):
    st=i*beat
    if i%2==0:
        idx=(t>=st)&(t<st+0.3); tt=t[idx]-st
        out[idx]+=0.35*np.exp(-tt*14)*np.sin(2*np.pi*(55+90*np.exp(-tt*30))*tt)
    for h in [0.5]:
        hs=st+h*beat; idx=(t>=hs)&(t<hs+0.06); tt=t[idx]-hs
        out[idx]+=0.04*np.exp(-tt*60)*rng.standard_normal(idx.sum())
fade=np.minimum(1,np.minimum(t/0.5,(dur-t)/1.5)); out*=fade
out/=np.max(np.abs(out))*1.15
d=(out*32767).astype(np.int16); st=np.stack([d,d],1)
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes(st.tobytes()); w.close()

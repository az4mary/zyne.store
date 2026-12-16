// Run from the studio root with node founder/sound.cjs
const fs=require('fs'), cp=require('child_process'), path=require('path');
const ff=path.join(path.dirname(require.resolve('@remotion/compositor-win32-x64-msvc/package.json')),'ffmpeg.exe');
const Hz=48000,n=46.5*Hz,TAU=Math.PI*2,cap=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const input=process.argv[2]||'../../Media_Asset/Intro_Video/VO.wav';
const decode=(f,c)=>{
 const bytes=cp.execFileSync(ff,['-v','error','-i',f,'-vn','-ar',String(Hz),'-ac',String(c),'-c:a','pcm_s16le','-f','wav','-'],{maxBuffer:32e6});
 const b=bytes.indexOf('data')+8;
 return Float32Array.from(new Int16Array(bytes.buffer,bytes.byteOffset+b,(bytes.length-b)/2),x=>x/32768)
};
const voice=decode(input,1), music=decode('public/intro/orchestral.mp3',2);
function filter(v,f,q,db,hipass=false){
 const A=10**(db/40),a=TAU*f/Hz,c=Math.cos(a),al=Math.sin(a)/(2*q);
 const [b0,b1,b2,a0,a1,a2]=hipass?[(1+c)/2,-1-c,(1+c)/2,1+al,-2*c,1-al]:[1+al*A,-2*c,1-al*A,1+al/A,-2*c,1-al/A];
 let z1=0,z2=0;for(let i=0;i<v.length;i++){const x=v[i],y=b0*x/a0+z1;z1=b1*x/a0-a1*y/a0+z2;z2=b2*x/a0-a2*y/a0;v[i]=y}
}
filter(voice,78,.72,0,true);filter(voice,310,.97,-1.9);filter(voice,2700,.86,1.75);filter(voice,6800,1.1,-1.05);
function env(samples,ch,hw){
 const p=new Float64Array(Math.ceil(samples.length/ch)+1);
 for(let k=0,j=1;k<samples.length;k+=ch,j++)p[j]=p[j-1]+samples[k]**2;
 return i=>{const hi=Math.min(i+hw,p.length-1),lo=Math.min(Math.max(0,i-hw),hi-1);return Math.sqrt((p[hi]-p[lo])/(hi-lo))}
}
const sp=env(voice,1,3800),bed=env(music,2,14800), long=env(voice,1,15000);
const fx=new Float32Array(n*2);
let seed=2026;const rand=()=>((seed=Math.imul(seed,16807)>>>0)/2147483648-1);
function tone(when,duration,freq,lev,decay,drift=0,pan=0,fi=.012){
 for(let i=0;i<duration*Hz;i++){let t=i/Hz,j=Math.round(when*Hz+i)*2;
 let val=lev*Math.sin(TAU*(freq*t+drift*(1-Math.exp(-t*33))))*Math.exp(-decay*t)*cap(t/fi)*cap((duration-t)/.16);
 fx[j]+=val*(1-pan);fx[j+1]+=val*(1+pan)}
}
function sweep(end,dur,vol,pan,br=.04){
 let x=0,y=0,z=0;
 for(let i=0;i<dur*Hz;i++){
  const u=i/(dur*Hz),p=Math.sin(Math.PI*u),j=2*(Math.round((end-dur*.64)*Hz)+i);
  x+=(rand()-x)*(.019+br*p*p);y+=(x-y)*.105;z+=(y-z)*.012;
  const f=(y-z)*vol*p**3;
  fx[j]+=f*(1-(2*u-1)*pan);fx[j+1]+=f*(1+(2*u-1)*pan);
 }
}
for(const [k,t] of [.46,3.53,6.47,9.54,12.9,14.64,16.92,18.74,19.6,22.6,23.77,27,29.91,31.91,33.44,36.47,37.55,39.52,40.96,42.46].entries()){
 let strong=[0,2,3,7,8,10,12,16,19].includes(k);
 sweep(t,strong?.68:.39,strong?.114:.071,k%2?.76:-.8,strong?.082:.049);
 if(strong)tone(t,.86,53,.067,5.3,1.28);
}
for(let t of [10.93,11.76,12.98,14.7,15.7,17.4,30.6,32,33.6,35.1,36.55,37.62,39.6]){
 tone(t,.105,410,.033,47,1.9,-.3,.002);tone(t+.032,.155,821,.011,41,0,.39,.001)
}
for(let [t,f] of [[23.54,440],[23.85,659.25],[42.43,293.66],[42.89,440],[43.25,587.33]]){
 tone(t,2.8,f,.019,2.45,.002,-.26,.03);tone(t+.13,2.4,f*1.001,.011,2.6,0,.4,.06);tone(t,1.5,f*2,.007,4.2,0,.05,.014)
}
let block=Buffer.alloc(44+n*4);block.write('RIFF');block.writeUInt32LE(block.length-8,4);block.write('WAVEfmt ',8);block.writeUInt32LE(16,16);block.writeUInt16LE(1,20);block.writeUInt16LE(2,22);block.writeUInt32LE(Hz,24);block.writeUInt32LE(Hz*4,28);block.writeUInt16LE(4,32);block.writeUInt16LE(16,34);block.write('data',36);block.writeUInt32LE(n*4,40);
let pk=0,en=0,vs=0,ms=0,sm=.22,vg=1;
for(let i=0;i<n;i++){
 let t=i/Hz;const r=sp(i),v=voice[i]||0;
 vg+=(cap(1.34*(.12/(.013+r))**.44,.66,1.95)-vg)*.002;
 const a=v*vg*(.35+.65*cap((r-.0016)/.011));
 const b=bed(i),duck=cap(long(i)*20);
 const goal=cap(.039/Math.max(.035,b),.125,.49)*(1.12-duck*.37)*(1-.62*cap((t-17.86)/.53)*cap((20.34-t)/.91))*(1+1.2*cap((t-42.1)/.5));
 sm+=(goal-sm)*.00035;
 vs+=a*a;
 for(let j=0;j<2;j++){
 let k=2*i+j,m=(music[k]||0)*sm*cap(t/.25)*cap((46.39-t)/1.4);
 ms+=m*m;let b=a+m+fx[k];
 b=Math.sign(b)*(Math.abs(b)<.68?Math.abs(b):.68+.18*Math.tanh((Math.abs(b)-.68)/.18));
 pk=Math.max(pk,Math.abs(b));en+=b*b;block.writeInt16LE(Math.round(b*32767),44+k*2);
 }
}
fs.writeFileSync('public/intro/finalmix.wav',block);
console.log({seconds:n/Hz,peak:20*Math.log10(pk),rms:10*Math.log10(en/(n*2)),voice:10*Math.log10(vs/n),music:10*Math.log10(ms/(2*n))})


// Rebuild this score and edit using only the source audio in public.
const fs=require('fs'),path=require('path'),cp=require('child_process');
const exe=path.join(path.dirname(require.resolve('@remotion/compositor-win32-x64-msvc/package.json')),'ffmpeg.exe');
const hz=48000, duration=39.5, n=Math.round(hz*duration);
const decode=(file,ch,filter='anull')=>{
  const b=cp.execFileSync(exe,['-v','error','-i','public/'+file,'-vn','-ar','48000','-ac',''+ch,'-af',filter,'-c:a','pcm_s16le','-f','wav','-'],{maxBuffer:15e6});
  const off=b.indexOf('data')+8;return new Int16Array(b.buffer,b.byteOffset+off,(b.length-off)/2)
};
const vo=decode('narration.mp3',1),founder=decode('founder.mp4',1),score=decode('score.mp3',2,'atempo=0.925');
const clamp=x=>Math.max(0,Math.min(1,x));
const read=(arr,t,ch=1,k=0)=> (arr[Math.round(t*hz)*ch+k]||0)/32768;
function segment(arr,t,start,end,inTime,fi=.025,fo=.045){
 if(t<start||t>end) return 0;
 return read(arr,t-start+inTime)*clamp((t-start)/fi)*clamp((end-t)/fo);
}
function wave(file,ab){
 let wav=Buffer.alloc(44+ab.length*2);wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(2,22);wav.writeUInt32LE(hz,24);wav.writeUInt32LE(hz*4,28);wav.writeUInt16LE(4,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(ab.length*2,40);
 let peak=0,energy=0;for(let i=0;i<ab.length;i++){let s=ab[i];peak=Math.max(Math.abs(s),peak);energy+=s*s;wav.writeInt16LE(Math.round(Math.max(-1,Math.min(1,s))*32767),44+i*2)}
 fs.writeFileSync(file,wav);console.log(file,20*Math.log10(peak),10*Math.log10(energy/ab.length))
}
const mix=new Float32Array(n*2), fx=new Float32Array(n*2);
let seed=13;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1};
const tau=Math.PI*2;
function accent(t0,len,deep,level,pan=0){
 let lp=0,lp2=0;
 for(let i=0;i<len*hz;i++){
   const t=i/hz,u=t/len,j=(Math.floor(t0*hz)+i)*2;
   lp+=(rnd()-lp)*(.065+u*.15);lp2+=(lp-lp2)*.038;
   let s=deep?Math.sin(tau*(47*t+1.6*(1-Math.exp(-t*23))))*Math.exp(-7*t)*clamp(t/.01):(lp-lp2)*Math.sin(u*Math.PI)**2;
   s*=level*clamp((1-u)*10);
   fx[j]+=s*(1-pan*(2*u-1));fx[j+1]+=s*(1+pan*(2*u-1))
 }
}
for(const t of [1.75,3.35,5.08,8.67,13.8,18.5,19.96,23.48,24.92,28.4,30.1,34.77])accent(t-.245,.36,false,.042,.7);
for(const t of [0.08,3.38,8.7,19.95,23.48,28.45,34.78])accent(t,.68,true,.065);
let dc=0;
for(let i=0;i<n;i++){
 let t=i/hz;
 let voice=segment(vo,t,.115,5.135,0)+segment(vo,t,8.72,37.3,6.55);
 const f=segment(founder,t,122/24,208/24,7/24,.2,.17);
 dc+=.007*(f-dc);
 let speech=voice*.952+1.12*(f-dc);
 let gain=(.245-.15*clamp((t-4.83)/.49)*clamp((8.96-t)/.51)+.073*clamp((t-27)/2)+.19*clamp((t-37)/.36))*clamp((duration-.08-t)/1.24);
 for(let j=0;j<2;j++){
 const x=speech+read(score,t,2,j)*gain+fx[i*2+j];
 mix[i*2+j]=Math.sign(x)*(Math.abs(x)>.76?.76+.138*Math.tanh((Math.abs(x)-.76)/.138):Math.abs(x));
 }
}
wave('public/master.wav',mix);


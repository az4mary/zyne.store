// Decode the entire file with error exit enabled. Compare the AAC clock to the input mix.
const fs=require('fs'),path=require('path'),cp=require('child_process');
const bin=path.dirname(require.resolve('@remotion/compositor-win32-x64-msvc/package.json'));
const ff=path.join(bin,'ffmpeg.exe'), probe=path.join(bin,'ffprobe.exe');
const file='../Founder-'+process.argv[2]+'.mp4';
const run=(program,args)=>cp.execFileSync(program,args,{maxBuffer:24e6,windowsHide:true});
const {streams,format}=JSON.parse(run(probe,['-v','error','-show_entries','stream=width,height,codec_name,duration,r_frame_rate,channels,nb_frames:format=size','-of','json',file]).toString());
console.log(file,streams,Number(format.size));
const [v,a]=streams;
const portrait=process.argv[2]==='Vertical';
if(streams.length!==2||v.width!==(portrait?1080:1920)||v.height!==(portrait?1920:1080)||+v.nb_frames!==1395||v.r_frame_rate!=='30/1'||Math.abs(v.duration-46.5)>.001||Math.abs(a.duration-46.5)>.07||a.channels!==2||v.codec_name!=='h264'||a.codec_name!=='aac')throw Error('Unexpected movie properties');
run(ff,['-v','error','-xerror','-threads','2','-i',file,'-c:v','rawvideo','-threads:v','1','-c:a','pcm_s16le','-f','null','-']);
console.log('Complete video and audio decode passed.');
function decoded(filename){
 let buf=run(ff,['-v','error','-i',filename,'-vn','-ar','24000','-ac','1','-c:a','pcm_s16le','-f','wav','-']);
 let start=buf.indexOf('data')+8;
 return new Int16Array(buf.buffer,buf.byteOffset+start,(buf.length-start)>>1);
}
let x=decoded('public/intro/finalmix.wav'), y=decoded(file);
let energy=0,peak=0;
for (let i=0;i<y.length;i++){energy+=y[i]**2;peak=Math.max(peak,Math.abs(y[i]))}
console.log('Decoded mono peak dB', (20*Math.log10(peak/32768)).toFixed(2),'RMS dB', (10*Math.log10(energy/y.length/32768**2)).toFixed(2));
for(const sec of [1,14,27,40,43]){
 const start=sec*24000;let corr=-1,lag=0;
 function test(d){let xy=0,xx=0,yy=0;for(let i=start;i<start+24000;i+=8){let a=x[i],b=y[i+d];xy+=a*b;xx+=a*a;yy+=b*b}let r=xy/Math.sqrt(xx*yy);if(r>corr){corr=r;lag=d}}
 for(let d=-2400;d<=2400;d+=6)test(d);
 const best=lag;for(let d=best-5;d<=best+5;d++)test(d);
 console.log('Mix at '+sec+'s, lag '+(lag/24).toFixed(2)+'ms, correlation '+corr.toFixed(4));
 if(Math.abs(lag)>720||corr<.89)throw Error('Check audio synchronisation');
}
let cues=fs.readFileSync('../Founder-English.srt','utf8').trim().split(/\r?\n\r?\n/);
const ms=t=>t.split(/[:,]/).reduce((x,y,i)=>x*(i===3?1000:60)+Number(y),0);
let prev=0;
for(let [j,c] of cues.entries()){
 const [id,line,txt]=c.split(/\r?\n/);
 const [a,b]=line.split(' --> ').map(ms);
 if(+id!==j+1||!txt||!(a>=prev&&a<b&&b<=46500))throw Error('Caption time or text invalid at '+id);
 prev=b;
}
if(cues.length!==15)throw Error('Missing captions');
console.log(cues.length+' English cues passed.');


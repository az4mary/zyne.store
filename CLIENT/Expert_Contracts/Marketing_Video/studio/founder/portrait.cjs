// Make a synchronised 30fps transparent portrait sequence. Optional colour source is a matched HD copy.
const path=require('path'),cp=require('child_process'),fs=require('fs'),sharp=require('sharp');
sharp.cache(false);sharp.concurrency(1);
const ff=path.join(path.dirname(require.resolve('@remotion/compositor-win32-x64-msvc/package.json')),'ffmpeg.exe');
const folder='../../Media_Asset/Intro_Video';
const input=process.argv[2]||folder+'/Original_Video.mp4';
const scale=Number(process.argv[3]||1),w=600*scale,h=400*scale, n=w*h;
const size=Math.round(1276*scale)+':'+Math.round(720*scale),crop=w+':'+h+':'+Math.round(386*scale)+':'+Math.round(60*scale);
const target=process.argv[4]||'founder/checks/key';
const mode=process.argv[5]||'sample';
const start=Number(process.argv[6]||0);
const lim=mode==='sample'?3:1267;
const streams=(src,m=false)=>{
 let p=cp.spawn(ff,['-v','error','-threads','2',...(start>0?['-ss',String(start)]:[]),'-i',src,'-an','-filter_threads','1','-r','30','-fps_mode','cfr','-vf','scale='+size+':flags=lanczos,crop='+crop,'-pix_fmt',m?'gray':'rgb24','-frames:v',String(lim),'-c:v','rawvideo','-threads:v','1','-f','image2pipe','-'],{stdio:['ignore','pipe','inherit'],windowsHide:true});
 p.on('close',code=>{if(code)process.exitCode=1});
 return p.stdout;
};
async function* frames(stream,sz){
 let b=Buffer.allocUnsafe(sz),at=0;
 for await(let chunk of stream){let i=0;while(i<chunk.length){let len=Math.min(sz-at,chunk.length-i);chunk.copy(b,at,i,i+len);at+=len;i+=len;if(at===sz){yield b;at=0;b=Buffer.allocUnsafe(sz)}}}
 if(at>0)throw Error('incomplete frame');
}
const clip=x=>x>255?255:x<0?0:x;
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
function key(rgb,mask){
 const buf=Buffer.alloc(n*4),e=Math.round(1.42*scale),d=Math.round(2.7*scale);
 for(let y=d;y<h;y++)for(let x=d;x<w-d;x++){
  const i=y*w+x,k=i*3,o=i*4;
  if(mask[i]<20)continue;
  let a=Math.min(mask[i],mask[i+e],mask[i-e],mask[i-e*w]);
  if(y<h-e)a=Math.min(a,mask[i+e*w]);
  let edge=smooth((a-48)/174);if(edge<.001)continue;
  const luma=.25*rgb[k]+.57*rgb[k+1]+.18*rgb[k+2];
  const lift=Math.max(0,(126-luma)/126);
  const rim=1-smooth((Math.min(mask[i-d],mask[i+d],mask[i-d*w])-40)/215);
  const col=rim*(x/w>.55?1:.64);
  const bright=1.06-0.16*rim;
  buf[o]=clip((rgb[k]*1.01-4)*bright+lift*3+col*8);
  buf[o+1]=clip((rgb[k+1]*1.014-5)*bright+lift*7+col*24);
  buf[o+2]=clip((rgb[k+2]*1.046-4)*bright+lift*12+col*33);
  buf[o+3]=Math.floor(255*edge);
 }
 return sharp(buf,{raw:{width:w,height:h,channels:4}}).sharpen({sigma:1.0,m1:.52,m2:1.35,x1:2,y2:6,y3:7});
}
(async()=>{
 if(fs.existsSync(target))throw Error('Use a fresh portrait directory');
 fs.mkdirSync(target);
 const col=frames(streams(input),n*3),m=frames(streams(folder+'/talking_head_matte.mp4',true),n);
 let got=0;const tasks=new Set();
 while(true){
  let [c,a]=await Promise.all([col.next(),m.next()]);if(c.done||a.done)break;
  let p=key(c.value,a.value).webp({quality:94,alphaQuality:99,effort:1}).toFile(target+'/'+got+'.webp');
  tasks.add(p);p.then(()=>tasks.delete(p));got++;if(tasks.size>=3)await Promise.race(tasks);
  if(got%300===0)console.log(got)
 }
 await Promise.all(tasks);console.log({got,w,h});if(got!==lim)throw Error('Unexpected frame count')
})().catch(e=>{console.error(e);process.exit(1)})


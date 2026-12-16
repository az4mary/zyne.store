// Run once the 16:9 master is complete. Uses exact 30fps frames throughout.
const path=require('path'),cp=require('child_process'),fs=require('fs'),sharp=require('sharp'),{once}=require('events');
const ff=path.join(path.dirname(require.resolve('@remotion/compositor-win32-x64-msvc/package.json')),'ffmpeg.exe');
const source='../../Media_Asset/Intro_Video/Original_Video_1080p.mp4',master='../Founder-Introduction.mp4',target='../Founder-Before-After.mp4';
const W=1920,H=1080,w=880,h=496,small=w*h*1.5,full=W*H*1.5;
const board=`<svg width="1920" height="1080" xmlns="http://www.w3.org/2000/svg">
<defs><radialGradient id="sky" cx="83%" cy="48%" r="83%"><stop stop-color="#114361"/><stop offset="1" stop-color="#031324"/></radialGradient>
<linearGradient id="mint"><stop stop-color="#2d96c4"/><stop offset="1" stop-color="#7df3b2"/></linearGradient>
<pattern id="lines" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="#97dbeb" opacity=".095" stroke-width="1.3"/></pattern></defs>
<rect width="1920" height="1080" fill="url(#sky)"/><rect width="1920" height="1080" fill="url(#lines)"/>
<g fill="#f1fbff" font-family="Arial, sans-serif">
<path d="M64 92h87" stroke="#7df3b2" stroke-width="5"/>
<text x="176" y="104" font-size="32" letter-spacing="6" font-weight="700" fill="#87edc2">EXPERT CONTRACTS</text>
<text x="60" y="191" font-size="74" font-weight="700" letter-spacing="-3">Founder introduction</text>
<text x="1854" y="181" font-size="38" text-anchor="end" fill="#c9ddea">Shaik Faiazuddin</text>
<path d="M64 231H1856" stroke="#77a5bf" opacity=".4"/>
<text x="64" y="309" font-size="34" letter-spacing="4" font-weight="bold" fill="#c3dbec">BEFORE</text>
<text x="976" y="309" font-size="34" letter-spacing="4" font-weight="bold" fill="#7df3b2">AFTER</text>
<text x="944" y="309" font-size="28" text-anchor="end" fill="#bcd1df">Original recording</text>
<text x="1856" y="309" font-size="28" text-anchor="end" fill="#ddf1ff">Cinematic edit</text>
<rect x="63" y="347" height="498" width="882" stroke="#aac5d6" stroke-width="2"/><rect x="975" y="347" height="498" width="882" stroke="url(#mint)" stroke-width="3"/>
<text x="64" y="961" font-size="26" letter-spacing="4" font-weight="bold" fill="#7df3b2">VOICE</text>
<text x="195" y="961" font-size="31" fill="#cde3ee">Original performance</text>
<text x="1854" y="961" font-size="31" fill="#cde3ee" text-anchor="end" id="scene">Training &amp; Consultancy</text>
<path d="M64 1013H1856" stroke="#30536b" stroke-width="4"/>
</g></svg>`;
const yuvin=['-f','image2pipe','-framerate','30','-c:v','rawvideo','-frame_size',String(full),'-video_size','1920x1080','-pixel_format','yuv420p','-i','-'];
function call(args,input){return cp.execFileSync(ff,['-v','error',...args],{input,maxBuffer:12000000,windowsHide:true})}
const raw=['-pix_fmt','yuv420p','-c:v','rawvideo','-threads:v','1','-f','image2pipe','-'];
const convert=(png)=>call(['-f','image2pipe','-c:v','png','-i','-',...raw],png);
async function* read(src,at=0,count=1266){
 const big=at>0,sz=big?full:small;
 const p=cp.spawn(ff,['-v','error','-threads','2',...(big?['-ss',String(at)]:[]),'-i',src,'-an','-filter_threads','1','-r','30','-fps_mode','cfr',...(!big?['-vf','scale='+w+':'+h+':flags=bicubic']:[]),'-frames:v',String(count),...raw],{stdio:['ignore','pipe','inherit'],windowsHide:true});
 const end=once(p,'close');let buf=Buffer.allocUnsafe(sz),k=0,n=0;
 for await(let chunk of p.stdout){let i=0;while(i<chunk.length){let m=Math.min(sz-k,chunk.length-i);chunk.copy(buf,k,i,i+m);i+=m;k+=m;if(k===sz){yield buf;k=0;n++;buf=Buffer.allocUnsafe(sz)}}}
 if((await end)[0]||k||n!==count)throw Error('Input length mismatch '+src+' '+n)
}
function place(frame,src,x){
 let a=0,b=0;
 for(let j=0;j<3;j++){
 const m=j?2:1,cols=w/m,rows=h/m,stride=W/m;
 for(let row=0;row<rows;row++)src.copy(frame,b+(348/m+row)*stride+x/m,a+row*cols,a+(row+1)*cols);
 a+=cols*rows;b+=W*H/(m*m);
 }
}
function line(img,n){
 const edge=Math.floor(896*n/1265)*2;
 for(let k=1010;k<1016;k++)img.fill(194,k*W+64,k*W+64+edge);
 for(let k=505;k<508;k++){let from=W*H+k*960+32; img.fill(119,from,from+edge/2);img.fill(71,from+518400,from+518400+edge/2)}
}
async function main(){

 const bg=convert(await sharp(Buffer.from(board)).png().toBuffer());
 if(bg.length!==full)throw Error('Invalid title background');
 for(const f of [source,master,'public/intro/finalmix.wav'])if(!fs.existsSync(f))throw Error('Missing input '+f);
 if(fs.existsSync(target))throw Error('Choose a fresh output');
 console.log('Comparison output expected 0 actual 0');
 const out=cp.spawn(ff,['-n','-v','error',...yuvin,'-i','public/intro/finalmix.wav','-map','0:v','-map','1:a','-c:v','libx264','-crf','17','-preset','veryfast','-threads:v','3','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',target],{stdio:['pipe','ignore','inherit'],windowsHide:true});
 const exit=once(out,'close');
 const a=read(source),b=read(master);
 const put=async buf=>{if(!out.stdin.write(buf))await once(out.stdin,'drain')};
 let count=0;
 for(;count<1266;count++){
  let [l,r]=await Promise.all([a.next(),b.next()]);
  if(l.done||r.done)throw Error('Short input stream '+count);
  const frame=Buffer.from(bg);
  place(frame,l.value,64);place(frame,r.value,976);line(frame,count);
  await put(frame);
  if(count%300===0)console.log('Paired frame',count);
 }
 await Promise.all([a.next(),b.next()]);
 for await(let v of read(master,42.2,129)){await put(v);count++}
 out.stdin.end();
 if((await exit)[0]!==0||count!==1395)throw Error('Comparison encode failed');
 console.log(count+' frames of comparison complete');
}
main().catch(e=>{console.error(e);process.exit(1)});

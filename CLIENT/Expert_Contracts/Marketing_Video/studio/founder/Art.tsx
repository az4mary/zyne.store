import React from 'react';
import {AbsoluteFill,Img,OffthreadVideo,staticFile,useVideoConfig,useCurrentFrame,Easing} from 'remotion';
import {Mark} from '../src/Graphics';
export const dark='#031426',mint='#7df3b2',aqua='#6fd0f7',paper='#f5fbff',ink='#072742';
export const clip=(x:number)=>Math.min(1,Math.max(0,x));
const curve=Easing.bezier(.18,.83,.23,1);
export const lin=(t:number,a:number,d=.6)=>clip((t-a)/d);
export const out=(t:number,a:number,d=.6)=>curve(lin(t,a,d));
export function s(t:number,a:number,d=.7){const v=lin(t,a,d);return v*v*(3-2*v)}
export const windowed=(t:number,a:number,b:number,d=.33)=>s(t,a,d)*(1-s(t,b-d,d));
export const useTime=()=>{const {fps,width:w,height:h}=useVideoConfig();const f=useCurrentFrame();return {f,t:f/fps,h,w,v:h>w}};
type Style=React.CSSProperties;
export const box=(left:number|string,top:number|string,width:number|string,height:number|string):Style=>({position:'absolute',left,top,width,height});
export const overlay=(bg:string,opacity=1):Style=>({...box(0,0,'100%','100%'),background:bg,opacity});
export const lift=(t:number,delay:number,len=.65,travel=44):Style=>({transform:'translateY('+((1-out(t,delay,len))*travel)+'px)',opacity:out(t,delay,len*.83)});
export const spread=(t:number,at:number,d:number,start:number,end:number)=>start+(end-start)*s(t,at,d);
export function Word({text,progress,size,weight=600,color=paper,spacing=-.058,align='left'}:{text:string,progress:number,size:number,weight?:number,color?:string,spacing?:number,align?:'left'|'center'}){
 return <div style={{fontWeight:weight,fontSize:size,color,letterSpacing:size*spacing,overflow:'hidden',position:'relative',marginLeft:'-.036em',lineHeight:1.13,paddingBottom:'.09em',marginBottom:'-.09em',whiteSpace:'nowrap',textAlign:align}}>
  <div style={{opacity:clip(progress*2),transform:'translateY('+(1-progress)*110+'%)'}}>{text}</div>
 </div>
}
export function Overline({children,p=1,light=false,size=27}:{children:React.ReactNode,p?:number,light?:boolean,size?:number}){
 return <div style={{display:'flex',alignItems:'center',fontSize:size,color:light?ink:paper,fontWeight:600,textTransform:'uppercase',letterSpacing:'.165em',gap:24,opacity:p,whiteSpace:'nowrap'}}><div style={{height:4,width:p*76,background:light?'#16885d':mint}}/>{children}</div>
}
export function Clip({src,start=0,rate=1,pos=50,filter='none'}:{src:string,start?:number,rate?:number,pos?:number,filter?:string}){
 const {fps}=useVideoConfig();
 return <OffthreadVideo muted volume={0} src={staticFile(src)} trimBefore={Math.round(start*fps)} playbackRate={rate} style={{...box(0,0,'100%','100%'),objectFit:'cover',objectPosition:pos+'% center',filter}}/>
}
export function Logo({size,p=1,color=false}:{size:number,p?:number,color?:boolean}){
 const lower=clip((p-.2)/.8),upper=clip(p*1.65);
 return <div style={{width:size,height:size*1.28,position:'relative',transform:'scale('+(.94+.06*p)+')'}}>
 {['polygon(0 0,100% 0,100% 36%,50% 46%,19% 36%,18% 59%,0 60%)','polygon(18% 37%,50% 47%,50% 100%,18% 100%)','polygon(50% 47%,100% 37%,100% 100%,50% 100%)'].map((mask,i)=>{
  const x=i===0?upper:lower;
  return <div key={i} style={{...box(0,0,'100%','100%'),clipPath:mask,opacity:x,transform:'translate('+((i===1?-1:i===2?1:0)*(1-x)*31)+'%,'+((1-x)*(i===0?-40:22))+'%)'}}><Mark size={size} dark={!color}/></div>})}
 </div>
}
export function BrandBug(){
 const {v,t}=useTime();const op=(1-s(t,18,.6))+(s(t,27,.7)*(1-s(t,40.6,.52)));
 return <div style={{...box(v?78:130,v?123:73,400,120),display:'flex',alignItems:'center',gap:16,opacity:.92*op}}>
 <Logo size={v?73:65}/><div style={{fontWeight:750,color:paper,fontSize:v?27:24,letterSpacing:'-.02em',lineHeight:1.04}}><span style={{color:mint}}>EXPERT</span><br/>CONTRACTS</div></div>
}
function dust(k:number){let x=Math.sin(k*39.6153)*43758.545;return x-Math.floor(x)}
export function Atmosphere(){
 const {h,w,t,v}=useTime();const b=clip(1-s(t,41.9,.55));
 return <AbsoluteFill style={{opacity:b,pointerEvents:'none'}}>
 <svg width={w} height={h} style={box(0,0,w,h)}>
 {Array.from({length:70},(_,i)=>{
  const x=dust(i*4+1)*w,y=dust(i*4+3)*h;
  return <circle key={i} fill={i%3?'#ccfaff':'#ffe5b7'} cx={(x+Math.sin(i*13+t*.2)*45)} cy={(y-t*(3+8*dust(i))+h)%h} opacity={.27*(.48+.45*Math.cos(i*t*.013+i))} r={.8+1.3*dust(i*4+2)}/>
 })}
 </svg>
 <div style={{...overlay('radial-gradient(ellipse at 50% 44%,transparent 59%,rgba(0,8,19,.42) 105%)')}}/>
 <div style={{...box(0,0,w,h),opacity:.032,background:'url('+staticFile('intro/grain.png')+') repeat',backgroundPosition:Math.floor(t*12)*173+'px '+Math.floor(t*12)*47+'px',mixBlendMode:'screen'}}/>
 <div style={{...box(0,v?h-92:h-50,w,2),opacity:.17,background:'linear-gradient(90deg,transparent 4%,#b5d6de 25%,transparent 80%)'}}/>
 </AbsoluteFill>
}
export function Transition({length=.74}:{length?:number}){
 const {w,h,t}=useTime(),u=t/length;
 return <AbsoluteFill style={{overflow:'hidden',pointerEvents:'none'}}>
 {[aqua,mint,dark,'#115777'].map((bg,i)=>{
 const m=s(u,i*.052,.78);
 return <div key={i} style={{...box(0,0,w*.65,h),background:i===3?'linear-gradient(90deg,transparent,#0e6d84)':bg,opacity:i===0?.28:1,transform:'translateX('+((-w*.65-h*.26)+(w*1.65+h*.54)*m)+'px) skewX(-14deg)'}}/>})}
 </AbsoluteFill>
}
export function Flare({cx,cy,p,size=800}:{cx:number,cy:number,p:number,size?:number}){
 return <div style={{...box(cx-size/2,cy-size/2,size,size),opacity:clip(p),mixBlendMode:'screen',pointerEvents:'none'}}>
 <div style={overlay('radial-gradient(ellipse at center,rgba(208,255,246,.82),rgba(71,226,196,.21) 5%,rgba(50,171,255,.09) 17%,transparent 58%)')}/>
 <div style={{...box('0%','49.65%','100%','.7%'),background:'radial-gradient(ellipse,white,rgba(100,247,255,.68) 12%,transparent 70%)'}}/>
 </div>
}
type K=[number,number,number,number,number,number,number,number];
function position(t:number,keys:K[]){
 const k=keys.findIndex(row=>t<row[0]);if(k<=0)return keys[k===0?0:keys.length-1];
 const a=keys[k-1],b=keys[k],p=s(t,a[0],b[0]-a[0]);return a.map((x,i)=>x+(b[i]-x)*p);
}
export function FounderLayer(){
 const {t,f,v}=useTime();
 if(t>=42.76)return null;
 // Time, centre x, bottom edge, width, height, corner radius, framing line opacity, portrait height factor.
 const keys:K[]=v?[
 [0,540,1105,1480,995,0,0,1],[3.1,540,1110,1520,1040,0,0,1],[6,540,1085,1500,999,0,0,1],[9,540,1110,1500,1050,0,0,1],
 [10.18,540,914,618,618,309,1,1.06],[17.9,540,924,638,638,319,1,1.07],
 [19.08,540,1130,1520,1050,0,0,1],[21.7,540,1115,1540,1090,0,0,1],
 [22.82,540,971,800,675,44,1,1.07],[26.82,540,976,820,691,42,1,1.06],[27.73,540,919,828,650,36,1,1.07],[29.42,540,919,828,650,36,1,1.07],
 [30.37,540,692,450,450,225,1,1.065],[40.29,540,692,450,450,225,1,1.065],[41.15,540,1260,1580,1105,0,0,1],[42.65,540,1260,1610,1125,0,0,1]
 ]:[
 [0,1375,1120,1600,1030,0,0,1],[3.1,1375,1110,1650,1080,0,0,1],[5.91,1430,1110,1510,992,0,0,1],[9.06,1395,1115,1630,1075,0,0,1],
 [10.21,1468,834,616,616,308,1,1.07],[17.8,1468,852,646,646,323,1,1.07],
 [19.35,960,1110,1730,1130,0,0,1],[21.55,960,1110,1790,1145,0,0,1],
 [22.85,1371,1110,1510,1004,0,0,1],[26.47,1383,1112,1560,1036,0,0,1],
 [27.5,1382,890,768,680,32,1,1.075],[29.53,1382,890,768,680,32,1,1.075],
 [30.43,1510,796,530,530,265,1,1.065],[40.21,1510,796,530,530,265,1,1.065],[41.1,960,1107,1700,1120,0,0,1],[42.72,960,1110,1720,1135,0,0,1]];
 const [,cx,bottom,w,h,r,frame,factor]=position(t,keys),y=bottom-h;
 const ph=h*factor,pw=ph*1.5;
 const op=(.9+.1*out(t,0,.43))*(1-s(t,18.13,.7)+s(t,19.06,.6))*(1-s(t,42.08,.52));
 const dial=windowed(t,9.68,18.5,.64)+windowed(t,30.01,40.78,.45);
 return <div style={{...box(cx-w/2,y,w,h),opacity:op,maskImage:v&&frame<.99?'linear-gradient(180deg,#000 '+(72+frame*27)+'%,rgba(0,0,0,'+frame+') 100%)':undefined}}>
 <div style={{...box(-w*.48,-h*.28,w*1.96,h*1.43),background:'radial-gradient(ellipse,rgba(91,205,228,.27),rgba(34,143,198,.08) 48%,transparent 69%)',opacity:1-frame*.8}}/>
 {dial>.005&&<svg width={w+104} height={h+104} viewBox="0 0 720 720" style={{position:'absolute',left:-52,top:-52,opacity:dial}}>
 <g transform={'rotate('+t*14+' 360 360)'} fill="none" stroke={mint}>
 <circle cx="360" cy="360" r="327" opacity=".46" strokeWidth="1.4" strokeDasharray="1.5 10"/>
 <circle cx="360" cy="360" r="337" strokeWidth="3" strokeDasharray="192 872" opacity=".88"/>
 <circle cx="360" cy="360" r="317" stroke="#ffffff" opacity=".5" strokeWidth="1" strokeDasharray="750 210"/>
 <circle cx="697" cy="360" r="5" fill={mint}/></g></svg>}
 <div style={{...box(0,0,w,h),overflow:'hidden',borderRadius:r,boxShadow:frame>.04?'0 38px 85px rgba(0,7,15,'+.34*frame+')':'none'}}>
 <div style={{...overlay('linear-gradient(144deg,#86bcce,#285773 57%,#061c30)',frame),borderRadius:r}}/>
 <div style={{...overlay('repeating-linear-gradient(106deg,transparent 0px 49px,rgba(214,247,255,.13) 50px, transparent 52px 81px)',frame)}}/>
 <Img src={staticFile('intro/hdPortrait/'+Math.min(f,1266)+'.webp')} style={{position:'absolute',bottom:-ph*.053,width:pw,height:ph,left:(w-pw)/2,objectFit:'contain'}}/>
 <div style={{...overlay('linear-gradient(transparent 68%,rgba(3,19,32,.11) 74%,rgba(3,19,32,.8))',1-.85*frame),maskImage:frame<.99?'linear-gradient(90deg,transparent,#fff 21% 79%,transparent)':undefined}}/>
 </div>
 <div style={{...box(-3,-3,w+6,h+6),padding:3,borderRadius:r+3,background:'linear-gradient(124deg,#e5fff9,#52edac 30%,#307bb2 68%,#99ddff)',opacity:frame,WebkitMask:'linear-gradient(white 0 0) content-box,linear-gradient(white 0 0)',WebkitMaskComposite:'xor',boxSizing:'border-box'}}/>
 </div>
}

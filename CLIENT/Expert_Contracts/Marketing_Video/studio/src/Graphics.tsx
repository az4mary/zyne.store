import React from 'react';
import {AbsoluteFill, OffthreadVideo,staticFile,useCurrentFrame,useVideoConfig,interpolate,Easing} from 'remotion';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/latin-800.css';
export const ink='#061f38', green='#75ec96', blue='#0677b9', forest='#218540';
export const clamp=(v:number)=>Math.min(1,Math.max(v,0));
export const ease=(f:number,a=0,d=12)=>interpolate(f,[a,a+d],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.18,.8,.18,1)});
export const useLayout=()=>{const {height:h}=useVideoConfig();return {h,extra:h-1350,vertical:h>1400,top:h>1400?180:75,bottom:h>1400?340:118,left:82}};
export const Fill:React.FC<{bg:string,opacity?:number}>=({bg,opacity})=><AbsoluteFill style={{background:bg,opacity}}/>;
export const Shot:React.FC<{n:number|string,start?:number,pos?:number,tint?:number,rate?:number}>=({n,start=0,pos=50,tint=.25,rate=1})=>{
 const {fps}=useVideoConfig();
 return <AbsoluteFill style={{background:ink}}>
  <OffthreadVideo name={String(n)} muted volume={0} src={staticFile(typeof n==='number'?'shot-'+n+'.mp4':n)} trimBefore={Math.round(start*fps)} playbackRate={rate}
    style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:pos+'% center'}}/>
  <Fill bg={'rgba(3,36,58,'+tint+')'}/>
 </AbsoluteFill>
}
export function Mark({size=90,dark=true}:{size?:number,dark?:boolean}){
 const b=dark?'#f8ffff':blue, g=dark?green:forest;
 return <svg width={size} height={size*1.28} viewBox="0 0 104 133" fill="none">
 <path d="M1 20 52 1 103 20 52 39Z M20 30L52 42 84 30V48L52 60 20 48Z" fill={b}/>
 <path d="M11 25V58" stroke={b} strokeWidth="3.6"/><circle cx="11" cy="45" r="3.3" fill={b}/><path fill={b} d="M8 49H14L15 77H7Z"/>
 <path d="M20 52L50 63V76L32 69V81L48 87V99L32 93V106L50 113V127L20 116Z" fill={g}/>
 <path d="M83 70C84 53 77 50 67 54C54 59 53 70 53 93C53 117 58 127 70 122C80 119 84 110 84 95L72 99C72 107 71 110 68 111C64 112 64 104 64 89C64 74 65 67 69 66C71 65 72 68 72 74Z" fill={b}/>
 </svg>
}
export const Brand:React.FC<{size?:number,dark?:boolean}>=({size=71,dark=true})=>
 <div style={{display:'flex',alignItems:'center',gap:size*.21}}>
  <Mark size={size} dark={dark}/>
  <div style={{fontSize:size*.438,letterSpacing:-size*.014,fontWeight:800,lineHeight:1.02,display:'flex',flexDirection:'column',paddingBottom:size*.02}}>
    <span style={{color:dark?green:forest}}>EXPERT</span><span style={{color:dark?'white':blue}}>CONTRACTS</span>
  </div>
 </div>
export function Corner(){const {left,top}=useLayout();return <div style={{position:'absolute',top,left}}><Brand/></div>}
export const Line:React.FC<{children:React.ReactNode,delay?:number,size?:number,color?:string,weight?:number,at?:number}>=({children,delay=0,size=98,color='white',weight=700,at})=>{
 const f=useCurrentFrame(),p=ease(at??f,delay,12);
 return <div style={{overflow:'hidden',fontSize:size,letterSpacing:-size*.056,whiteSpace:'nowrap',fontWeight:weight,lineHeight:1.12,paddingRight:8,marginTop:-.035*size,paddingBottom:size*.065,marginBottom:-.065*size}}>
 <div style={{color,transform:'translateY('+(104*(1-p))+'%)',opacity:clamp(p*3)}}>{children}</div></div>
}
export const Label:React.FC<{children:React.ReactNode,delay?:number}>=({children,delay=0})=>{
 const f=useCurrentFrame(),p=ease(f,delay);
 return <div style={{display:'flex',alignItems:'center',gap:20,fontSize:29,fontWeight:700,letterSpacing:3.7,textTransform:'uppercase',color:'#fff',marginBottom:31,opacity:p,whiteSpace:'nowrap'}}>
  <span style={{display:'inline-block',width:66*p,height:6,background:green}}/>{children}
 </div>
}
export function Shade({alpha=.86}:{alpha?:number}){return <Fill bg={'linear-gradient(180deg,rgba(3,20,37,.69),rgba(3,20,37,.02) 27%,rgba(3,20,37,.07) 42%,rgba(3,20,37,'+alpha+') 80%,#03182c 107%)'}/>}
export function Grid({strength=.13}:{strength?:number}){
 return <AbsoluteFill style={{backgroundImage:'linear-gradient(90deg,#80c7f3 1px,transparent 1px),linear-gradient(#80c7f3 1px,transparent 1px)',backgroundSize:'72px 72px',opacity:strength}}/>
}
// Vector architectural linework. Each tower is drawn independently.
export function Skyline({f,color,opacity=1}:{f:number,color:string,opacity?:number}){
 const draw=(a:number)=>Math.max(0,1-ease(f,a,40));
 return <svg width="1080" height="430" viewBox="0 0 1080 430" style={{display:'block',opacity}} fill="none" stroke={color} strokeWidth="2.3" strokeLinejoin="round">
 {Array.from({length:26},(_,i)=>{const x=i*44-20,w=i%2?29:40,hh=65+(i*53)%102,y=430-hh;return <g key={i} opacity=".48" strokeDasharray="1" strokeDashoffset={draw(i%12)}>
 <path pathLength={1} d={'M'+x+' 430V'+y+'l'+w+' -14V430'}/>
 <path pathLength={1} d={'M'+(x+7)+' 430V'+(y+9)+'M'+(x+w-8)+' 430V'+y}/></g>})}
 <g strokeDasharray="1" strokeDashoffset={draw(0)} strokeWidth="3">
 <path pathLength={1} d="M0 426H1080 M-26 425V271L64 225V425 M108 425V200L165 169L180 425 M194 425V298L220 286V256H263V425 M269 425L296 146L371 98L400 425 M301 144L377 260L286 342 M405 425L425 229L519 180V425 M429 230L516 321L410 396 M528 425L625 32L710 425 M543 357H694M561 266H675 M580 200L660 200 M622 49V3 M602 165a21 21 0 1 1 42 0a21 21 0 1 1 -42 0 M708 425V182L761 154V425 M772 425L799 38L812 22L907 22L919 38L945 425 M813 40Q858 268 905 40Z M815 425L800 38 M904 22L919 425 M951 425V222L1015 178V425 M1021 425V271L1080 229"/>
 </g>
 <g opacity=".74" strokeDasharray="1" strokeDashoffset={draw(7)} strokeWidth="1.6">
 {Array.from({length:13},(_,i)=><path key={i} pathLength={1} d={'M'+(793-i)+' '+(182+i*17)+'h'+(137+2*i)+' M'+(579-i*4)+' '+(220+i*15)+'h'+(85+i*7)+' M'+(290-i)+' '+(194+i*17)+'l'+(77+i)+' -31'}/>)}
 <path pathLength={1} d="M105 200L180 425 M165 169L108 425 M66 425V224L88 240V425 M236 254V168 M923 265V81L1005 91M979 87V123M908 82H1031 M924 81L935 62L977 87"/>
 </g>
 </svg>
}


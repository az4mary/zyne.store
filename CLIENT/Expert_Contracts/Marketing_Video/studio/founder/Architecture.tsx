import {useId} from 'react';
import {box,clip,lin,mint,out,s} from './Art';
type V=[number,number,number];
// Orthographic model in metres. Draw the floors in depth order around the building core.
export function Towers({t,x,y,scale=1,rotation=.67,alpha=1,build=1,wire=false,light=false}:{t:number,x:number,y:number,scale?:number,rotation?:number,alpha?:number,build?:number,wire?:boolean,light?:boolean}){
 const id='t'+useId().replace(/[^0-9a-z]/ig,'');
 const theta=rotation+.24*Math.sin(.34*t),a=Math.cos(theta),b=Math.sin(theta),co=.89,si=.456;
 const line=light?'#09719b':'#90e5f1',accent=light?'#007455':mint;
 const point=([x,y,z]:V)=>[(550+(a*x-b*y)*3.2).toFixed(1),(650+(b*x+a*y)*si*3.2-z*co*3.2).toFixed(1)].join(',');
 const path=(...vs:V[])=>'M'+vs.map(point).join('L');
 let grid='',details='',site='';
 for(let i=-18;i<=18;i++)grid+=path([i*15,-260,0],[i*15,260,0])+path([-260,i*15,0],[260,i*15,0]);
 for(let i=-7;i<=7;i++)details+=path([i*15,100,0],[i*15,108,0])+path([-105,i*15,0],[-114,i*15,0]);
 for(let i=0;i<5;i++){let d=88+i*3;site+=path([-d,-d,0],[d,-d,0],[d,d,0],[-d,d,0])+'Z'}
 function block(k:number,cx:number,cy:number,w:number,depth:number,floors:number,rise:number){
  const count=clip(build*1.3-k*.085)*floors,H=count*5.5,base=rise*clip(build*3);
  if(!count)return null;
  const corner=(i:number,z:number):V=>{const q=1-.14*z/(floors*5.5);return [cx+(i===1||i===2?1:-1)*w*q/2,cy+(i>=2?1:-1)*depth*q/2,z+base]};
  const slab=(h:number)=>path(corner(0,h),corner(1,h),corner(2,h),corner(3,h))+'Z';
  const face=(i:number,j:number)=>path(corner(i,0),corner(j,0),corner(j,H),corner(i,H))+'Z';
  let bal='',mull='',floorLines='',crn='',glow='';
  for(let f=0;f<count;f++){
    const h=f*5.5;
    bal+=path(corner(1,h),corner(2,h),corner(3,h));
    floorLines+=slab(h);
    if(f%6===1)glow+=path(corner(1,h),corner(2,h),corner(3,h));
  }
  for(let i=0;i<4;i++)crn+=path(corner(i,0),corner(i,H+5));
  for(let i=1;i<=2;i++)for(let j=1;j<11;j++){
    const c=(z:number)=>corner(i,z).map((e,k)=>e+(corner(i+1,z)[k]-e)*j/11) as V;
    mull+=path(c(0),c(H))
  }
  return <g key={k} stroke={line} fill="none">
   <path d={floorLines} opacity={wire?.43:.22} strokeWidth={1.25}/>
   <path d={face(1,2)} fill={'url(#'+id+'a)'} fillOpacity={wire?.11:.96}/>
   <path d={face(2,3)} fill={'url(#'+id+'b)'} fillOpacity={wire?.1:.91}/>
   <path d={slab(H)} fill={line} fillOpacity={.25} stroke={accent} strokeWidth={2}/>
   <path d={mull} opacity=".58" strokeWidth="1.25"/><path d={bal} opacity=".86" strokeWidth="1.5"/>
   <path d={glow} stroke={accent} strokeWidth="3"/><path d={crn} strokeWidth="2.5"/>
   <path d={path(corner(3,H+5),corner(3,H+34))+path(corner(1,H+5),corner(1,H+26))} opacity=".62" strokeDasharray="3 4"/>
   {k===1&&<><path d={path([-99,-52,0],[-99,-52,H+base],corner(0,H))+path([-106,-52,0],[-92,-52,0])+path([-106,-52,H+base],[-92,-52,H+base])} strokeWidth="1.8" strokeDasharray="7 3"/>
    <circle cx={point([-99,-52,H+base]).split(',')[0]} cy={point([-99,-52,H+base]).split(',')[1]} r={5} fill={accent}/></>}
  </g>
 }
 const d=clip(build*2);
 return <svg viewBox="0 0 1100 980" width={1100*scale} height={980*scale} style={{...box(x-550*scale,y-490*scale,1100*scale,980*scale),opacity:alpha,overflow:'visible'}} fill="none">
 <defs>
 <linearGradient id={id+'a'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#51d2c0"/><stop offset="1" stopColor="#11558e"/></linearGradient>
 <linearGradient id={id+'b'} x1="0" y1="0" x2=".6" y2="1"><stop stopColor="#388db2"/><stop offset="1" stopColor="#041833"/></linearGradient></defs>
 <g stroke={line}><path d={grid} strokeWidth="1" opacity={.18*d}/><path d={details} strokeWidth={2} opacity={.66*d}/><path d={site} pathLength={1} strokeDasharray="1" strokeDashoffset={1-d} strokeWidth={1.6} opacity={.6}/></g>
 <g>{block(0,0,0,145,138,3,0)}{block(1,-33,-25,52,51,29,16.5)}{block(2,33,-8,49,61,18,16.5)}{block(3,-12,42,72,32,9,16.5)}</g>
 </svg>
}
export function DesignSheet({t,w,h,opacity=1}:{t:number,w:number,h:number,opacity?:number}){
 const p=out(t,0,1.55);
 let walls='M45 44H1380V880H45Z M60 60V863H1364V60Z M86 493h236v-89h508v199h267V172H862V92H456v114H86Z M92 487H318V398H826V608H1102V165H866V86H448V200H86Z';
 for(let i=0;i<23;i++)walls+='M'+(340+11*i)+' 422v114';
 for(let j=0;j<5;j++)walls+='M'+(184+j*204)+' 629v186h171V629Z';
 return <svg width={w} height={h} style={{...box(0,0,w,h),opacity:opacity*p}} viewBox="0 0 1400 920" preserveAspectRatio="xMidYMid slice" stroke="#93e6f8" fill="none">
 <g transform={'translate('+(-92+60*Math.sin(t*.25))+' 85) rotate(-13 700 400) scale(1.17)'}>
 <path d={walls} strokeWidth={2.5} pathLength="1" strokeDasharray="1" strokeDashoffset={1-out(t,.1,2.8)}/>
 {Array.from({length:14},(_,i)=><g key={i} transform={'translate('+i*110+' 0)'} opacity={.7}>
 <path d="M0 0V940M-20 80H105M-8 69L8 92 M-8 868L8 889" strokeDasharray="12 5" strokeWidth="1.4"/>
 <circle cx={0} cy={80} r={5}/></g>)}
 {Array.from({length:8},(_,i)=><path key={i} d={'M-40 '+(i*149)+'H1560'} opacity=".67" strokeDasharray="20 12" strokeWidth="1.4"/>)}
 <path d="M350 630v80a80 80 0 0 1-80-80h80 M869 404h80a80 80 0 0 1-80 80v-80 M603 353h150v-71M303 487h-68v-68H180" strokeWidth="3"/>
 <path d={'M'+(-200+1800*lin(t,0,5))+' 0v1000'} stroke={mint} strokeWidth="4" opacity={.48*(1-s(t,4.2,.8))}/>
 </g></svg>
}

import {AbsoluteFill,useCurrentFrame} from 'remotion';
import {Fill,Grid,Corner,Shot,Label,Line,Shade,Skyline,useLayout,ease,clamp,green,ink} from './Graphics';

export function Hook({index}:{index:number}){
 const f=useCurrentFrame(),{bottom,left,extra,h}=useLayout();
 const [a,b]=[['The drawings','changed.'],['The deadline','didn’t.'],['Who pays for','the extra work?']][index];
 return <AbsoluteFill>
 {index===0?<Shot n={1439} start={.2} tint={.2} pos={49}/>:index===1?<Shot n={3971} start={1} rate={2.3} pos={31} tint={.05}/>:<Shot n={4648} start={.3} tint={.11} pos={37}/>}
 <Shade/><Corner/>
 {index===0&&<svg style={{position:'absolute',left:0,top:h*.212}} width={1080} height={480} viewBox="0 0 1080 480" fill="none">
  <g transform="translate(565 240) rotate(-12)" opacity={clamp((41-f)/7)}>
   <path stroke={green} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1-ease(f,2,27)} d="M-184 132 Q-263 111 -225 55 Q-288 24 -247 -15 Q-274 -80 -212 -87 Q-206 -136 -132 -126 Q-97 -162 -38 -141 Q4 -189 69 -148 Q144 -170 161 -130 Q224 -146 240 -87 Q304 -91 284 -29 Q332 9 281 53 Q306 111 239 109 Q208 173 144 134 Q77 183 36 146 Q-9 184 -74 143 Q-148 181 -184 132Z"/>
   <path d="M245 -85l95 -59h135" pathLength={1} strokeDasharray={1} strokeDashoffset={1-ease(f,15,10)} stroke={green} strokeWidth={3}/>
  </g>
 </svg>}
 {index===1&&<div style={{position:'absolute',top:255+extra*.32,right:84,width:246,height:246}}>
 <svg viewBox="0 0 250 250" fill="none" stroke="#fff" strokeWidth="3">
  <circle cx={125} cy={125} r={111} opacity={.4}/>
  {Array.from({length:48},(_,i)=><path key={i} transform={'rotate('+i*7.5+' 125 125)'} d={i%4===0?'M125 19v14':'M125 19v5'}/>)}
  <path d="M125 57V125L172 156" strokeWidth={6} strokeLinecap="round"/>
  <path d="M125 15V125" stroke={green} strokeWidth={4} transform={'rotate('+Math.floor(f/5)*9+' 125 125)'}/>
  <circle cx={125} cy={125} r={7} fill={green} stroke="none"/>
 </svg></div>}
 <div style={{position:'absolute',bottom:bottom+45,left}}>
  <Line size={index===2?109:112} at={index===0?f+6:f}>{a}</Line>
  <Line size={index===2?109:112} color={green} delay={index===0?6:4}>{b}</Line>
 </div>
 </AbsoluteFill>
}

export function Founder(){
 const f=useCurrentFrame(),{extra,left}=useLayout();
 const y=152+extra*.49;
 const tall=745;
 return <AbsoluteFill style={{background:ink}}>
   <Fill bg="linear-gradient(120deg,#0b4163,#051d36 70%)"/><Grid strength={.075}/>
   <div style={{position:'absolute',top:y-122,left,display:'flex',gap:23,alignItems:'center',fontSize:30,fontWeight:700,color:'#ffffff',letterSpacing:4}}>
     <span style={{height:6,width:58,background:green}}/> EXPERT CONTRACTS
   </div>
   <div style={{position:'absolute',top:y-3,height:tall,width:1080,overflow:'hidden'}}>
      <Shot n="founder.mp4" start={7/24} tint={0} pos={50}/>
   </div>
   <div style={{position:'absolute',top:y+740,left:0,height:8,width:1080*ease(f,1,21),background:'linear-gradient(90deg,#58d88a 43%,#108bcd 43%)'}}/>
   <div style={{position:'absolute',top:y+805,left}}>
    <Line size={85} delay={2}>Shaik Faiazuddin</Line>
    <div style={{fontSize:44,fontWeight:600,letterSpacing:-1.1,color:green,opacity:ease(f,8),marginTop:10}}>Founder &amp; CEO</div>
    <div style={{fontSize:37,color:'#d3e6f2',letterSpacing:-.8,marginTop:26,opacity:ease(f,13)}}>30+ years in construction and contracts</div>
   </div>
 </AbsoluteFill>
}

export function Region(){
 const f=useCurrentFrame(),{bottom,left,h}=useLayout();
 return <AbsoluteFill>
  {f<86?<Shot n={4010} start={.13} rate={1.49} tint={.11} pos={54}/>:<Shot n="brand-film.mp4" start={24.875} tint={.12} pos={50}/>}
  <Shade alpha={.95}/><Corner/>
  <div style={{position:'absolute',bottom:bottom+423,opacity:.59*ease(f,17),width:1080,transform:'translateY('+(-17*f/124)+'px)'}}>
   <Skyline f={f-18} color="#c9fcff"/>
  </div>
  <div style={{position:'absolute',height:3,background:green,top:h-bottom-427,left:0,width:1080*ease(f,17,27)}}/>
  <div style={{position:'absolute',bottom:bottom+41,left}}>
   <Label delay={2}>Construction advisory</Label>
   <Line size={105} delay={15}>Saudi Arabia</Line>
   <Line color={green} size={105} delay={36}>&amp; the Gulf</Line>
  </div>
 </AbsoluteFill>
}

export function Review(){
 const f=useCurrentFrame(),{left,bottom}=useLayout();
 return <AbsoluteFill>
  {f<56?<Shot n={307} start={3.25} pos={61} tint={.09}/>:<Shot n={1437} start={2.65} pos={46} tint={.12}/>}
  <Shade/><Corner/>
  <div style={{position:'absolute',bottom:bottom+48,left}}>
   <Label>Tender review</Label>
   {f<56?<><Line size={117}>Before</Line><Line size={117} color={green} delay={4}>you sign.</Line></>:<>
   <Line at={f-56} size={109}>Spot costly</Line>
   <Line at={f-56} delay={3} size={109} color={green}>gaps.</Line></>}
  </div>
 </AbsoluteFill>
}

export function Shift(){
 const {left,bottom}=useLayout();
 return <AbsoluteFill>
  <Shot n={1439} start={8.45} tint={.21} pos={46}/><Shade/><Corner/>
  <div style={{position:'absolute',bottom:bottom+44,left}}>
  <Line size={108}>When plans</Line><Line delay={3} size={108} color={green}>change.</Line>
  </div>
 </AbsoluteFill>
}

export function Training(){
 const f=useCurrentFrame(),{left,bottom,top,extra}=useLayout();
 return <AbsoluteFill>
  <Fill bg="linear-gradient(120deg,#0b4163,#051d36 70%)"/><Grid strength={.075}/><Corner/>
  <div style={{position:'absolute',top:top+128+extra*.105,height:570+extra*.15,width:1080,overflow:'hidden'}}>
    <Shot n="brand-film.mp4" start={47.625} pos={38} tint={.04} rate={.813}/>
    <div style={{position:'absolute',height:7,width:1080,bottom:0,background:'linear-gradient(90deg,#58d88a 43%,#108bcd 43%)'}}/>
  </div>
  <div style={{position:'absolute',bottom:bottom+52,left}}>
   <Label>Corporate training</Label>
   <Line size={104}>Help your team</Line>
   <Line delay={7} size={104} color={green}>spot risk early.</Line>
   <div style={{fontSize:39,letterSpacing:-.8,color:'#e3f6ff',fontWeight:500,marginTop:37,opacity:ease(f,15)}}>On site, in the classroom or online</div>
  </div>
 </AbsoluteFill>
}


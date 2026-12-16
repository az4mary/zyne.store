import {AbsoluteFill,Sequence} from 'remotion';
import {box,Clip,clip,dark,Flare,lift,lin,Logo,mint,out,overlay,Overline,paper,s,useTime,windowed,Word} from './Art';
import {DesignSheet,Towers} from './Architecture';

export function Setting(){
 const {t,v,w,h}=useTime();
 const rp=v?'50% 30%':'75% 42%';
 return <AbsoluteFill style={{background:dark}}>
 <div style={overlay('radial-gradient(ellipse at '+rp+',#3f91aa 3%,#154564 40%,#031326 80%)')}/>
 {t<9.85&&<AbsoluteFill style={{opacity:1-s(t,9.34,.5)}}>
  <div style={{...overlay('transparent',.34),mixBlendMode:'luminosity'}}><Clip src="intro/40680.mp4" start={.05} rate={1.08}/></div>
  <div style={overlay(v?'linear-gradient(0deg,#021222 21%,transparent 76%)':'linear-gradient(78deg,#021326 8%,rgba(3,22,42,.63) 47%,transparent 95%)')}/>
  <DesignSheet t={t+.3} w={w} h={h} opacity={.14*(1-s(t,3.15,.95))}/>
  <Towers t={t} x={v?900:1300} y={v?820:690} scale={v?1.78:1.93} alpha={.44*s(t,2.89,1.2)} wire build={out(t,2.97,3.4)}/>
  <div style={{...box(v?-180:920,-430,400,h*2),background:'linear-gradient(92deg,transparent,rgba(202,255,252,.14) 92%,rgba(158,247,250,.03))',transform:'translateX('+(-850+2800*lin(t,-1.25,10))+'px) skew(-28deg)'}}/>
 </AbsoluteFill>}
 <Sequence name="Industrial night" from={282} durationInFrames={101}>
   <AbsoluteFill style={{opacity:s(t,9.4,.6)}}><Clip src="intro/4359.mp4" start={.45} rate={1.46} pos={53}/></AbsoluteFill>
 </Sequence>
 <Sequence name="Cranes on site" from={383} durationInFrames={55}><Clip src="shot-4010.mp4" rate={2.6} start={1}/></Sequence>
 <Sequence name="Glass and steel" from={438} durationInFrames={32}><Clip src="intro/40680.mp4" rate={2.5} start={4}/></Sequence>
 <Sequence name="Refinery skyline" from={470} durationInFrames={107}><Clip src="intro/4360.mp4" start={4} rate={1.7} pos={55}/></Sequence>
 {t>9.3&&t<19.25&&<AbsoluteFill style={{opacity:s(t,9.3,.47)}}>
 <div style={overlay(v?'linear-gradient(0deg,#02101f 0%,rgba(2,17,34,.86) 40%,rgba(3,19,32,.19) 76%,#06162b)':'linear-gradient(88deg,#020e1e 0%,rgba(1,18,33,.71) 42%,rgba(3,23,43,.22) 72%,rgba(1,20,34,.53))')}/>
 <div style={overlay('linear-gradient(0deg,#031426,transparent 49%,rgba(3,19,33,.61))')}/>
 </AbsoluteFill>}
 <Sequence name="A new horizon" from={571} durationInFrames={255}>
  <AbsoluteFill style={{opacity:s(t,19.03,.46)*(1-s(t,26.46,.86))}}>
    <Clip src="shot-3971.mp4" start={1.1} rate={1.03} pos={33}/>
    <div style={overlay(v?'linear-gradient(0deg,#031225 20%,rgba(3,24,47,.25) 80%,#1f3246)':'linear-gradient(90deg,#041221 0%,rgba(2,18,33,.82) 37%,rgba(3,16,29,.14) 84%,rgba(6,33,56,.38))')}/>
    <div style={overlay('linear-gradient(0deg,#031328,transparent 42%)')}/>
  </AbsoluteFill>
 </Sequence>
 {t>26.5&&t<41.45&&<AbsoluteFill style={{opacity:s(t,26.5,.57)*(1-s(t,40.58,.72))}}>
 <div style={overlay('radial-gradient(ellipse at 55% 53%,#114b69,#052642 56%,#021326 93%)')}/>
 <Sequence from={798} durationInFrames={348} name="Working drawings">
 <AbsoluteFill style={{opacity:.13*(1-s(t,36.85,1.2)),mixBlendMode:'luminosity'}}><Clip src="shot-1439.mp4" start={2.2} rate={.91}/></AbsoluteFill>
 </Sequence>
 <DesignSheet t={t-26.3} w={w} h={h} opacity={.16-.085*s(t,29,.72)}/>
 <div style={{...overlay('transparent',.6),backgroundImage:'linear-gradient(90deg,#89cfe41f 1px,transparent 1px),linear-gradient(180deg,#89cfe41f 1px,transparent 1px)',backgroundSize:'72px 72px',backgroundPosition:'center '+(t*3)+'px'}}/>
 {t<30.3&&<Towers t={t} x={v?890:884} y={v?1190:620} scale={1.18} alpha={.55*(1-s(t,29.57,.56))} build={out(t,26.65,2.1)} wire/>}
 </AbsoluteFill>}
 <Sequence name="Evening skyline" from={1215} durationInFrames={74}>
 <AbsoluteFill style={{opacity:s(t,40.5,.59)}}><Clip src="shot-4854.mp4" start={.12} rate={.85}/>
 <div style={overlay('linear-gradient(0deg,#031426 3%,rgba(4,19,37,.27) 69%,#04243c)')}/></AbsoluteFill>
 </Sequence>
 <div style={overlay('#031222',s(t,17.98,.82)*(1-s(t,19.05,.56)))}/>
 </AbsoluteFill>
}
export function Early(){
 const {t,v}=useTime(),x=v?82:138,y=v?1120:412;
 const q=.73+.27*out(t,.08,.88);
 return <AbsoluteFill>
 {t<3.65&&<div style={{...box(x,y,v?900:1010,560),opacity:1-s(t,3.11,.46),transform:'translateY('+(18*(1-out(t,0,2.25))-27*s(t,3.11,.48))+'px)'}}>
 <Overline p={q} size={v?30:26}>Founder &amp; CEO</Overline>
 <div style={{marginTop:33}}>
 <Word text="Shaik" size={v?117:127} weight={400} progress={1}/>
 <Word text="Faiazuddin" size={v?128:143} weight={700} progress={1}/>
 </div>
 <div style={{marginTop:37,display:'flex',gap:22,alignItems:'center',...lift(t,-.14,1.08,28),color:mint,fontWeight:550,fontSize:v?46:43,letterSpacing:'-.035em'}}>Expert Contracts</div>
 </div>}
 {t>3.15&&t<6.46&&<div style={{...box(x,v?1150:380,1000,520),opacity:1-s(t,5.98,.47)}}>
 <Overline p={out(t,3.3,.4)}>Industry experience</Overline>
 <div style={{height:32}}/>
 <Word text="Contracts" size={v?115:131} progress={out(t,3.39,.58)}/>
 <Word text="& project" weight={400} size={v?106:119} progress={out(t,3.58,.67)}/>
 <Word text="management" color={mint} size={v?106:119} progress={out(t,3.8,.68)}/>
 </div>}
 {t>5.9&&<div style={{...box(v?66:126,v?1074:232,980,740),opacity:1-s(t,9.07,.51)}}>
  <div style={{...lift(t,6.03,.95,100),fontSize:v?403:493,fontWeight:750,lineHeight:1.045,letterSpacing:'-.087em',marginLeft:'-.031em',color:'transparent',backgroundImage:'linear-gradient(155deg,#ffffff 19%,#78efbb 55%,#318aa8 81%)',WebkitBackgroundClip:'text',backgroundClip:'text'}}>30</div>
  <div style={{position:'absolute',left:v?533:622,top:v?252:315,...lift(t,6.46,.73),fontWeight:600,fontSize:v?76:85,letterSpacing:'-.065em'}}>YEARS</div>
  <div style={{marginTop:12,marginLeft:18}}><Overline p={out(t,6.7,.63)} size={v?29:31}>of industry experience</Overline></div>
  <svg width={900} height={38} style={{marginTop:28,marginLeft:18}}>
   {Array.from({length:31},(_,i)=><path key={i} d={'M'+(i*27+2)+' 0v'+(i%5?10:29)} stroke={i%5?aquaBlue:mint} opacity={out(t,6.76+i*.046,.22)} strokeWidth="3"/>)}</svg>
 </div>}
 </AbsoluteFill>
}
const aquaBlue='#83bcda';
export function Career(){
 const {v,t}=useTime();
 const rows=[['Aramco',10.81],['Bechtel',11.71],['Qatar Petroleum',12.86],['Qatari Diar',14.6],['ORYX GTL',15.6],['McDermott',17.29]] as const;
 const index=rows.reduce((x,[,at],i)=>x+(i?s(t,at-.11,.36):0),0);
 const hh=v?115:117;
 return <AbsoluteFill style={{opacity:windowed(t,9.54,18.62,.45)}}>
 <div style={{...box(v?85:153,v?1024:288,1080,640)}}>
 <Overline p={out(t,9.55)} size={v?26:27}>Professional experience</Overline>
 <div style={{position:'absolute',top:v?95:84,width:1090,height:hh*3.32,overflow:'hidden',maskImage:'linear-gradient(transparent,#000 20%,#000 76%,transparent)'}}>
 {rows.map(([name,at],i)=>{
  const dist=i-index,active=clip(1-Math.abs(dist)),p=out(t,9.63+i*.1,.64);
  return <div key={at} style={{...box(0,hh*(1.07+dist),1070,hh),fontWeight:600,fontSize:v?94:105,letterSpacing:'-.055em',display:'flex',alignItems:'center',color:active>.5?paper:'#bad6e1',opacity:(.36+.64*active)*p,transformOrigin:'0 50%',transform:'translateX('+((1-p)*116+active*15)+'px) scale('+(.7+.3*active)+')'}}>
  <div style={{height:8,width:52,background:mint,opacity:active,marginRight:29}}/>{name}</div>
 })}
 </div>
 <div style={{...box(0,v?504:524,v?818:910,4),background:'#f1f9ff33'}}><div style={{height:4,background:mint,width:100*lin(t,9.74,8.42)+'%'}}/></div>
 </div>
 </AbsoluteFill>
}
export function Pivot(){
 const {w,h,t}=useTime(),x=w/2,y=h*.495;
 const p=out(t,18.08,.78),q=1-s(t,18.96,.63);
 return <AbsoluteFill style={{opacity:windowed(t,18.05,19.8,.5)}}>
 <svg width={w} height={h} style={box(0,0,w,h)}>
 {Array.from({length:24},(_,i)=><g key={i} transform={'translate('+x+' '+y+') rotate('+(i*15+12*p)+')'}>
 <path d={'M'+(1-p)*(120+i*24)+' 0h'+(39+(1-p)*1219)} stroke={i%3===1?mint:'#7bbed2'} opacity=".51" strokeWidth={i%5===0?3:1}/></g>)}
 <circle cx={x} cy={y} r={25+550*(1-p)+300*(1-q)} strokeWidth="2" opacity=".6" fill="none" stroke={paper}/>
 </svg>
 <Flare cx={x} cy={y} p={p*q} size={1400}/>
 </AbsoluteFill>
}
export function Announce(){
 const {v,t}=useTime();
 const x=v?84:143;
 return <AbsoluteFill>
 {t>19.41&&t<22.86&&<div style={{...box(0,v?1175:847,v?1080:1920,300),opacity:windowed(t,19.52,22.38,.57),textAlign:'center',zIndex:4}}>
 <div style={{...lift(t,19.6,.9),fontSize:v?45:38,letterSpacing:'.23em',textTransform:'uppercase',fontWeight:500,textShadow:'0px 3px 28px #031426'}}>A new journey</div>
 <div style={{height:4,background:mint,width:166*out(t,20.22,.86),margin:'34px auto'}}/></div>}
 {t>22&&t<27.52&&<div style={{...box(x,v?1038:292,1000,635),opacity:1-s(t,26.54,.6)}}>
  <Logo size={v?120:157} p={out(t,22.01,1.22)}/>
  <div style={{height:v?26:38}}/>
  <Word text="EXPERT" weight={800} size={v?112:128} color={mint} progress={out(t,22.77,.74)}/>
  <Word text="CONTRACTS" weight={800} size={v?112:128} progress={out(t,23.17,.78)}/>
  <div style={{marginTop:26,fontWeight:530,fontSize:v?33:34,letterSpacing:'.13em',textTransform:'uppercase',...lift(t,23.64,.76)}}>Training &amp; Consultancy</div>
  <Flare cx={90+670*lin(t,22.5,1.8)} cy={v?183:262} p={windowed(t,22.6,24.1,.7)*.65}/>
 </div>}
 {t>26.55&&<div style={{...box(x,v?1111:403,1000,540),opacity:1-s(t,29.6,.48)}}>
 <Overline p={out(t,26.75)}>Our services</Overline>
 <div style={{height:34}}/>
 <Word text="Expertise" size={v?134:139} progress={out(t,26.84,.73)}/>
 <Word text="in action." size={v?134:139} color={mint} progress={out(t,27.08,.75)}/>
 </div>}
 </AbsoluteFill>
}

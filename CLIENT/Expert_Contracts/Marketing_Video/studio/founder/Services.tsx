import {AbsoluteFill} from 'remotion';
import {box,clip,Flare,ink,lift,lin,Logo,mint,out,overlay,Overline,paper,s,useTime,windowed,Word} from './Art';
import {Towers} from './Architecture';
import {Skyline} from '../src/Graphics';

function Diagrams({t}:{t:number}){
 const rows=['Structure','Envelope','Interiors'],A=out(t,31.5,1.05),B=s(t,33.08,.61),C=out(t,34.77,.78),D=s(t,36.05,.58);
 const amounts=['320 m³','175 m²','245 m²'];
 return <svg width="100%" height="100%" viewBox="0 0 1050 478" fill="none" style={{display:'block',overflow:'visible'}}>
 <path d="M1 84H1046M1 188H1046M1 292H1046M1 396H1046" stroke="#fffffe" strokeWidth="1.7" opacity=".34"/>
 <g fontSize={25} fontWeight="600" letterSpacing={3} fill={paper}>
  <text x="3" y="48" opacity={1-B}>PROJECT SCHEDULE</text>
  <text x="3" y="48" opacity={B}>WORK PACKAGE</text>
  <text x="282" y="48" opacity={B}>BUDGET SHARE</text>
  <text x="888" y="48" opacity={D}>QTY</text>
 </g>
 <g opacity={.39*(1-B)}>
 {Array.from({length:11},(_,i)=><path key={i} d={'M'+(270+76*i)+' 78v319'} stroke="#8cdbe8" strokeDasharray="3 9" strokeWidth="2"/>)}
 </g>
 {rows.map((name,i)=>{
 const p=out(t,30.01+i*.17,.73),plan=[271,481,688][i],width=[196,204,170][i],change=A*(i===0?0:147);
 const w=(width*(1-B)+[461,310,213][i]*B)*p,offset=(plan+change)*(1-B)+278*B,top=115+104*i;
 return <g key={name} opacity={p}>
 <text x="4" y={top+32} fontWeight={500} fontSize="34" fill={paper} letterSpacing="-.8">{name}</text>
 <rect x={plan} y={top-7} rx={4} width={width*p} height={55} stroke="#e3eefa" opacity={.86*(1-B)} strokeDasharray="6 7" strokeWidth="2.2"/>
 <rect x={offset} y={top} width={w} height="41" rx="3" fill={i===0?'#75c9f4':i===1?mint:'#31bda9'}/>
 {i===1&&<g opacity={(1-B)*A}><rect x={plan} y={top} height="41" width={change} fill="#ffcf79" opacity=".27"/>
 {Array.from({length:9},(_,j)=><path key={j} d={'M'+(plan+j*14*A)+' '+(top+39)+'l20 -36'} stroke="#ffd48b" strokeWidth="3"/>)}</g>}
 {i<2&&<path d={'M'+(offset+w-10)+' '+(top+47)+'v22h'+((i===0?33:27)+(i===0?A*147:0))+'v26'} stroke={mint} strokeWidth="2.8" opacity={1-B}/>}
 <text x={offset+w+22} y={top+33} fontSize={34} fontWeight={550} fill={paper} opacity={B*C}>{[47,31,22][i]}%</text>
 <text x={885} y={top+32} fontSize={34} fill={paper} opacity={D}>{amounts[i]}</text>
 </g>
 })}
 <g stroke="#ffcc7e" strokeWidth="3" opacity={(1-B)*s(t,31.65,.51)}>
 <path d="M859 307V49 M1005 306V49 M859 63h146m-133 -9l-12 9 12 9m122 -18l10 9 -10 9"/>
 <text x={932} y={38} stroke="none" fill="#ffdc9f" fontSize={25} fontWeight={700} textAnchor="middle" letterSpacing={2}>DELAY</text></g>
 <text x={3} y={448} fill="#b5d1de" fontWeight="500" fontSize={23} letterSpacing="3">ILLUSTRATIVE PROJECT</text>
 </svg>
}
export function Services(){
 const {t,v}=useTime();
 const states=[[29.91,'Construction','claims'],[31.73,'Extension of time','claims'],[33.28,'Budget','preparation'],[35,'Cost','estimation'],[36.26,'Bill of quantities','(BOQ)'],[37.36,'Engineering','design'],[39.28,'Management','consulting']] as const;
 const item=states.reduce((k,[a],i)=>a<=t?i:k,0),[start,l1,l2]=states[item];
 const progress=out(t,start,.38),sc=v?.86:1;
 const end=1-s(t,40.48,.48);
 return <AbsoluteFill style={{opacity:windowed(t,29.83,41.05,.39)*end}}>
 <div style={{...box(v?89:139,v?1271:218,v?943:1120,350),zIndex:2}}>
 <Word text={l1} progress={progress} size={v?96:106} weight={550}/>
 <Word text={l2} progress={out(t,start+.058,.4)} size={v?102:112} weight={650} color={mint}/>
 </div>
 <div style={{...box(v?85:140,v?789:536,1050*sc,478*sc),transform:'translateY('+(1-out(t,29.9,.7))*42+'px) scale('+(1-.12*s(t,37,.62))+')',opacity:1-s(t,37.06,.46)}}>
 <Diagrams t={t}/></div>
 {t>37&&<Towers t={t} x={v?537:746} y={v?1030:768} scale={v?.54:.66} alpha={out(t,37.17,.65)} rotation={.31+(t-37)*.18} build={out(t,37.15,1.76)}/>}
 </AbsoluteFill>
}
export function End(){
 const {t,v,w,h}=useTime(),p=out(t,42.22,.84);
 const start=v?282:85;
 return <AbsoluteFill style={{opacity:s(t,42.09,.49)}}>
 <div style={overlay('linear-gradient(168deg,#fbfdfd,#f7fbff 54%,#d7edef)')}/>
 <div style={{position:'absolute',bottom:-18,left:-10,transformOrigin:'0 100%',transform:'scale('+(v?1.04:1.81)+')',opacity:.55}}>
 <Skyline f={(t-42.04)*30} color="#0a7898" opacity={.36}/></div>
 <div style={{...box(0,0,w,17),background:'linear-gradient(90deg,#0b7fb8 64%,#208843 64%)'}}/>
 <div style={{...box(0,start,w,h-start),display:'flex',alignItems:'center',flexDirection:'column',color:ink,textAlign:'center'}}>
 <Logo size={v?199:172} p={p} color/>
 <div style={{fontSize:v?82:102,letterSpacing:'-.056em',fontWeight:800,lineHeight:1.16,marginTop:22,whiteSpace:'nowrap',...lift(t,42.34,.61)}}>
 <span style={{color:'#208441'}}>EXPERT</span> <span style={{color:'#0875ad'}}>CONTRACTS</span></div>
 <div style={{fontSize:v?29:30,marginTop:8,textTransform:'uppercase',letterSpacing:'.18em',fontWeight:600,...lift(t,42.39,.63)}}>Training &amp; Consultancy</div>
 <div style={{width:186*out(t,42.5,.69),height:5,background:'#208441',marginTop:v?62:38,marginBottom:v?49:34}}/>
 <div style={{fontSize:v?55:52,letterSpacing:'-.046em',fontWeight:550,lineHeight:1.23,...lift(t,42.59,.7)}}>
 Clear contracts. {v&&<br/>}Controlled projects. {v&&<br/>}<span style={{color:'#187744'}}>Confident decisions.</span></div>
 <div style={{...lift(t,42.73,.69),display:'flex',alignItems:'center',flexDirection:'column'}}>
 <div style={{fontWeight:550,marginTop:v?80:76,fontSize:v?41:38,letterSpacing:'-.045em'}}>Book your free consultation</div>
 <div style={{fontWeight:730,fontSize:v?70:65,marginTop:14,letterSpacing:'-.042em'}}>+966 535 946 638</div>
 <div style={{fontWeight:550,fontSize:v?40:38,marginTop:20,display:'flex',alignItems:'center',flexDirection:v?'column':'row',gap:v?12:32,letterSpacing:'-.032em'}}>
 <span style={{color:'#0070a9'}}>expertcontracts.ca</span>{!v&&<span style={{color:'#28904d'}}>·</span>}<span>info@expertcontracts.ca</span></div></div>
 </div></AbsoluteFill>
}
export function Flash(){
 const {t,v,w,h}=useTime();
 const r=clip(1-Math.abs(t-42.28)/.4);
 return <AbsoluteFill style={{pointerEvents:'none'}}>
 <div style={{...overlay('linear-gradient(94deg,transparent 0%,rgba(255,255,254,.75) 51%,transparent 90%)',r),transform:'translateX('+(-w+2*w*lin(t,41.91,.7))+'px) skewX(-20deg)'}}/>
 <Flare p={r} cx={w/2} cy={v?h*.45:h*.57} size={w*2.4}/>
 </AbsoluteFill>
}
export function FinishMark(){
 const {v,t}=useTime();
 return <div style={{...box(v?252:124, v?1317:840,735,129),opacity:windowed(t,40.96,42.37,.27)}}><Overline size={v?32:26} p={out(t,40.93,.43)}>Expert Contracts</Overline></div>
}

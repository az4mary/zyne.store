import {AbsoluteFill,useCurrentFrame} from 'remotion';
import {Fill,Corner,Shot,Mark,Shade,Skyline,useLayout,ease,clamp,green,blue,forest,ink} from './Graphics';

export function Signature(){
 const f=useCurrentFrame(),{left,bottom}=useLayout();
 return <AbsoluteFill>
  <Shot n={4854} start={.72} pos={54} tint={.05}/>
  <Shade alpha={.88}/><Corner/>
  <div style={{position:'absolute',bottom:bottom+52,left}}>
   {['Clear contracts.','Controlled projects.','Confident decisions.'].map((line,i)=>{
    const p=ease(f,[31,69,109][i],12);return <div key={line} style={{opacity:p,transform:'translateY('+42*(1-p)+'px)',fontSize:86,color:i===2?green:'white',fontWeight:700,letterSpacing:-4.3,lineHeight:1.17}}>{line}</div>
   })}
   <div style={{height:7,marginTop:42,background:green,width:192*ease(f,17,26)}}/>
  </div>
 </AbsoluteFill>
}
function Phone(){return <svg width={60} height={60} viewBox="0 0 64 64" fill="none" style={{marginRight:22}}>
<path d="M8 56l4-14A25 25 0 1 1 22 54Z" stroke={forest} strokeWidth={4.25} strokeLinejoin="round"/>
<path d="M24 18C15 19 18 31 25 38Q42 53 47 41Q48 38 45 37L39 34Q37 33 35 37Q31 37 26 29L29 25L26 19Z" fill={forest}/></svg>}
export function Contact(){
 const f=useCurrentFrame(),{extra}=useLayout(),y=110+extra*.4;
 return <AbsoluteFill style={{background:'#f5f9fa'}}>
 <Fill bg="linear-gradient(174deg,#ffffff 0%,#f5fbff 55%,#e1eef4 100%)"/>
 <div style={{position:'absolute',top:0,height:18,width:1080,background:'linear-gradient(90deg,#0881bc 0%,#0881bc 68%,#35a352 68%)'}}/>
 <div style={{position:'absolute',bottom:0,left:0}}>
  <Skyline f={f-5} color="#0d6b9a" opacity={.28}/>
 </div>
 <div style={{position:'absolute',top:y,left:0,width:1080,display:'flex',alignItems:'center',flexDirection:'column',textAlign:'center',color:ink}}>
  <div style={{height:227,display:'flex',alignItems:'center',transform:'translateY('+(1-ease(f,0,14))*-33+'px) scale('+(.89+.11*ease(f,0,14))+')',opacity:ease(f,0,8)}}>
   <Mark size={166} dark={false}/>
  </div>
  <div style={{fontSize:74,letterSpacing:-3.9,fontWeight:800,lineHeight:1.07,color:blue,opacity:ease(f,2,10)}}><span style={{color:forest}}>EXPERT</span> CONTRACTS</div>
  <div style={{letterSpacing:4.5,fontSize:30,fontWeight:600,textTransform:'uppercase',color:'#36546a',marginTop:18,opacity:ease(f,2,11)}}>Training &amp; Consultancy</div>
  <div style={{background:forest,height:6,width:118*ease(f,5,12),marginTop:58,marginBottom:52}}/>
  <div style={{fontSize:79,fontWeight:700,letterSpacing:-4,lineHeight:1.06,opacity:ease(f,3,11),transform:'translateY('+25*(1-ease(f,3))+'px)'}}>Book your free<br/>consultation.</div>
  <div style={{display:'flex',alignItems:'center',justifyContent:'center',letterSpacing:-2,fontWeight:700,fontSize:62,marginTop:60,opacity:ease(f,9,10)}}><Phone/>+966 535 946 638</div>
  <div style={{color:blue,fontWeight:650,letterSpacing:-1.4,fontSize:47,marginTop:22,opacity:ease(f,12,10)}}>expertcontracts.ca</div>
  <div style={{fontSize:38,letterSpacing:-.6,color:'#304e68',fontWeight:500,marginTop:12,opacity:ease(f,14,10)}}>info@expertcontracts.ca</div>
  <div style={{fontSize:25,fontWeight:600,letterSpacing:2.35,color:'#385972',marginTop:70,opacity:clamp((f-18)/10)}}>SAUDI ARABIA · CR 7053779828</div>
 </div>
 </AbsoluteFill>
}


import {AbsoluteFill,useCurrentFrame} from 'remotion';
import {Fill,Grid,Corner,Label,Line,green,ease,useLayout,clamp} from './Graphics';
export function Claim(){
 const f=useCurrentFrame(),{extra,left,bottom}=useLayout();
 const step=f<52?0:f<85?1:2;
 const tt=f-[0,52,85][step];
 const words=[['Trace the','delay.'],['Document','the costs.'],['Build your','claim.']][step];
 return <AbsoluteFill>
  <Fill bg="linear-gradient(118deg,#0d4267 0%,#061e38 69%)"/>
  <Grid strength={.085}/><Corner/>
  <div style={{position:'absolute',left,top:276+extra*.38,width:910,transform:'translateY('+65*(1-ease(f,0,14))+'px)'}}>
    <svg viewBox="0 0 916 510" width={916} height={510} fill="none">
    <g opacity=".67" stroke="#7fb7d3" strokeWidth={1.8}>
    {Array.from({length:9},(_,i)=><path key={i} d={'M'+(9+i*112)+' 112V471'} strokeDasharray="3 8"/>)}
    <path d="M8 112H906M8 473H906"/>
    </g>
    <text x={8} y={64} fill="#dbf1ff" fontSize={32} fontWeight={600} letterSpacing={2}>PROJECT SCHEDULE</text>
    {[0,1,2].map(i=>{
      const offset=i*231+11,d=[230,265,188][i],y=152+i*114;
      const advance=133*ease(f,22,22);
      return <g key={i} transform={'translate('+offset+' '+y+')'}>
       <rect width={d*ease(f,i*4,15)} height="49" y={-3} stroke="#caecfc" strokeWidth={2} strokeDasharray="7,6"/>
       {i===1&&<g><rect y={5} width={advance} height={33} fill="#ffd283" opacity={.23}/>
       <g opacity={ease(f,24,17)} stroke="#ffd283" strokeWidth={3}>
        {Array.from({length:8},(_,k)=><path key={k} d={'M'+(k*15)+' 38l15 -33'}/>)}
       </g></g>}
       <rect x={i?advance:0} width={d*ease(f,4+i*4,13)} y={5} height={33} fill={i===0?'#57bce9':green}/>
       {i<2&&<path d={'M'+(d-12+(i?advance:0))+' 42v36H'+(255+advance)+'v29'} stroke={green} strokeWidth={3} opacity={ease(f,7+i*4,10)}/>}
      </g>
    })}
    <g opacity={ease(f,25,14)} strokeWidth={3} stroke={green}>
    <path d="M661 374V184M793 382V184" strokeDasharray="6 9"/>
    <path d="M662 202H792m-118 -9l-11 9 11 9m106 -18l11 9 -11 9"/>
    <text x={726} y={168} stroke="none" fill={green} fontSize={27} fontWeight={700} textAnchor="middle" letterSpacing={2}>DELAY</text>
    </g>
    <path d="M0 478H915" stroke={green} strokeWidth="6" pathLength="1" strokeDasharray="1" strokeDashoffset={1-clamp((f-53)/33)}/>
   </svg>
  </div>
  <div style={{position:'absolute',bottom:bottom+43,left}}>
    <Label>Construction claims</Label>
    <Line size={108} at={tt+2}>{words[0]}</Line>
    <Line size={108} delay={2} at={tt+2} color={green}>{words[1]}</Line>
  </div>
 </AbsoluteFill>
}


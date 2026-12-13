import {AbsoluteFill, Audio,Composition,Sequence,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {Hook,Founder,Region,Review,Shift,Training} from './Scenes';
import {Claim} from './Claim';
import {Signature,Contact} from './Finale';
import {ease,ink,green,blue} from './Graphics';
const Sweep=()=>{
 const f=useCurrentFrame(),{height}=useVideoConfig();
 return <AbsoluteFill style={{pointerEvents:'none'}}>
  {[green,blue,ink].map((c,i)=><div key={c} style={{position:'absolute',height:height+8,top:-4,width:1590,transform:'translateX('+(-1840+3210*ease(f,i*1.6,14))+'px) skewX(-11deg)',background:c}}/>)}
 </AbsoluteFill>
}
const Film=()=>(
 <AbsoluteFill style={{backgroundColor:ink,fontFamily:'Inter, Arial, sans-serif',color:'white'}}>
   <Sequence name="Drawing revision" durationInFrames={42}><Hook index={0}/></Sequence>
   <Sequence name="Deadline" from={42} durationInFrames={38}><Hook index={1}/></Sequence>
   <Sequence name="Cost question" from={80} durationInFrames={42}><Hook index={2}/></Sequence>
   <Sequence name="Founder • original sound" from={122} durationInFrames={86}><Founder/></Sequence>
   <Sequence name="Saudi Arabia and the Gulf" from={208} durationInFrames={124}><Region/></Sequence>
   <Sequence name="Tender review" from={332} durationInFrames={112}><Review/></Sequence>
   <Sequence name="Change in scope" from={444} durationInFrames={35}><Shift/></Sequence>
   <Sequence name="Delay analysis" from={479} durationInFrames={118}><Claim/></Sequence>
   <Sequence name="Training" from={597} durationInFrames={84}><Training/></Sequence>
   <Sequence name="Brand promise" from={681} durationInFrames={154}><Signature/></Sequence>
   <Sequence name="Free consultation" from={835} durationInFrames={113}><Contact/></Sequence>
   <Sequence name="Reveal brand" from={201} durationInFrames={18}><Sweep/></Sequence>
   <Sequence name="Contact transition" from={828} durationInFrames={18}><Sweep/></Sequence>
   <Audio name="Narrator, founder and music" src={staticFile('master.wav')}/>
 </AbsoluteFill>
);
export const MyComposition=()=>(
 <>
  <Composition id="ExpertContracts" component={Film} width={1080} height={1350} fps={24} durationInFrames={948}/>
  <Composition id="ExpertContractsVertical" component={Film} width={1080} height={1920} fps={24} durationInFrames={948}/>
 </>
);


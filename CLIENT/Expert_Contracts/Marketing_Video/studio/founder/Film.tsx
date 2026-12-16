import {AbsoluteFill,Audio,Composition,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {Atmosphere,BrandBug,dark,FounderLayer,Transition} from './Art';
import {Announce,Career,Early,Pivot,Setting} from './Scenes';
import {End,FinishMark,Flash,Services} from './Services';
function Story(){
 const f=useCurrentFrame();
 return <AbsoluteFill style={{backgroundColor:dark,fontFamily:'Inter,Arial,sans-serif',color:'white'}}>
 {f<1286&&<Setting/>} 
 {f<293&&<Early/>} 
 {f>=280&&f<560&&<Career/>} 
 {f>=540&&f<596&&<Pivot/>} 
 {f>575&&f<910&&<Announce/>} 
 {f>890&&f<1235&&<Services/>} 
 <FounderLayer/>
 {f<1286&&<Atmosphere/>} 
 {f<1286&&<BrandBug/>} 
 {f>1215&&<FinishMark/>} 
 <Sequence name="Career transition" from={274} durationInFrames={24}><Transition length={.74}/></Sequence>
 <Sequence name="Project transition" from={885} durationInFrames={24}><Transition length={.74}/></Sequence>
 {f>=1260&&<End/>} 
 {f>=1250&&f<1287&&<Flash/>} 
 <Audio name="Founder · score · sound design" src={staticFile('intro/finalmix.wav')}/>
 </AbsoluteFill>
}
export function Film(){
 return <>
 <Composition id="FounderIntroduction" component={Story} width={1920} height={1080} fps={30} durationInFrames={1395}/>
 <Composition id="FounderVertical" component={Story} width={1080} height={1920} fps={30} durationInFrames={1395}/>
 </>
}

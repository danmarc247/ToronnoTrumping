import { CatmullRomCurve3, Vector3, MathUtils } from 'three';
import { FADE_SECONDS } from '../audio/FinaleScore';
import type { SoundEngine } from '../audio/SoundEngine';

export const PLAQUE_SECONDS = 9;
export const CAPTION_SECONDS = 4 * PLAQUE_SECONDS;

type Score = Pick<SoundEngine,'beginFinale'|'playFireBurst'|'playDaylightEndingChoir'|'creditsClock'|'endFinale'>;

// A single arc-length path. Cross downtown, follow the shoreline, turn inland,
// traverse the north ridge and return via the eastern shops and Queen’s Park.
const route = new CatmullRomCurve3([
  [-20,1.35,12], [-48,7,60], [-132,8,105], [-250,7,92],
  [-286,5,4], [-284,6,-77], [-206,7,-126], [-98,7,-82],
  [18,9,-44], [144,8,22], [252,6,92], [182,6,148],
  [42,9,135], [-22,13,64], [-7,14,-45], [-44,9,-172],
  [-159,7,-216], [-254,7,-212], [-214,6,-244], [-80,10,-238],
  [48,10,-245], [180,9,-235], [273,6,-242], [286,6,-150],
  [225,6,-52], [153,8,-134], [82,9,-176], [38,8,-110],
  [-20,12,-34], [-20,1.35,12]
].map(([x,y,z])=>new Vector3(x,y,z)));
route.arcLengthDivisions=1200;

export function flyover(t:number, camera:Vector3, focus:Vector3, home:Vector3, anchor=route.points[0]){
  const u=MathUtils.clamp(t,0,1);
  // Ease only at take-off and landing. No pauses or reversals at waypoints.
  const ramp=.055;
  const distance=u<ramp ? u*u/(2*ramp) : u>1-ramp ? 1-ramp-(1-u)**2/(2*ramp) : u-ramp/2;
  route.getPointAt(distance/(1-ramp),focus);
  // Rise vertically above the street before banking out over the roofs.
  // Reverse the manoeuvre on approach so the final descent stays clear too.
  const edge=Math.min(u,1-u);
  const lift=MathUtils.smoothstep(edge,0,.043);
  const bank=MathUtils.smoothstep(edge,.024,.075);
  focus.lerp(anchor,1-bank);
  const yaw=Math.atan2(home.x-anchor.x,home.z-anchor.z)+u*2*Math.PI+1.22*Math.sin(4*Math.PI*u);
  const outskirts=MathUtils.smoothstep(Math.max(Math.abs(focus.x)-45,-focus.z),155,245);
  const height=92+24*Math.sin(10*Math.PI*u)+38*Math.sin(3*Math.PI*u)**2-35*outskirts;
  const radius=height*(.58+.18*Math.cos(8*Math.PI*u));
  camera.set(focus.x+Math.sin(yaw)*radius,focus.y+height,focus.z+Math.cos(yaw)*radius);
  const altitude=MathUtils.lerp(home.y,camera.y,lift);
  camera.lerp(home,1-bank);
  camera.y=altitude;
}

export class ClosingTour {
  private start=performance.now();
  private covered=false;
  private swapped=false;
  private revealed=false;
  private sounded=false;
  private beat=-1;
  progress=0;
  elapsed=-3;
  constructor(private audio:Score, private onBeat?:(index:number)=>void,
              private onCredits?:(seconds:number,duration:number)=>void,
              private transition?:{white:(opacity:number)=>void;swap:()=>void}){
    audio.beginFinale();
  }

  update(now=performance.now()){
    const seconds=(now-this.start)/1000-FADE_SECONDS;
    if(seconds<0) return false;
    if(!this.sounded){
      this.sounded=true;
      this.audio.playFireBurst(true);
      this.audio.playDaylightEndingChoir(CAPTION_SECONDS+3);
    }
    this.elapsed=seconds-3;
    if(this.transition && !this.revealed){
      // Give the browser a full frame of white on each side of the swap,
      // even when a slow frame skips the entire opaque interval.
      if(!this.covered && this.elapsed>=-1.85){
        this.covered=true;
        this.transition.white(1);
        this.holdAt(-1.85);
        return false;
      }
      if(!this.swapped && this.elapsed>=-1.7){
        this.swapped=true;
        this.transition.swap();
        this.holdAt(-1.7);
        return false;
      }
      const white=MathUtils.smoothstep(this.elapsed,-3,-1.85)*(1-MathUtils.smoothstep(this.elapsed,-1.45,0));
      this.transition.white(white);
      this.revealed=this.elapsed>=0;
    }
    const beat=Math.min(3,Math.floor(this.elapsed/PLAQUE_SECONDS));
    if(beat!==this.beat){
      this.beat=beat;
      this.onBeat?.(beat);
    }
    if(this.elapsed<CAPTION_SECONDS)return false;
    const clock=this.audio.creditsClock(this.elapsed-CAPTION_SECONDS);
    this.progress=Math.min(1,clock.seconds/clock.duration);
    this.onCredits?.(clock.seconds,clock.duration);
    return this.progress>=1;
  }

  private holdAt(time:number){
    this.start+=(this.elapsed-time)*1000;
    this.elapsed=time;
  }

  dispose(){this.audio.endFinale();}
}


// Replay owns only the camera and score. Never invoke the story completion callback.
export class CreditsReplay {
  private start=performance.now();
  private anchor:Vector3;
  private home:Vector3;
  readonly camera=new Vector3();
  readonly focus=new Vector3();
  constructor(private audio:Pick<Score,'beginFinale'|'creditsClock'|'endFinale'>,
    tree:{x:number;z:number},private roll:(seconds:number,duration:number)=>void){
    this.anchor=new Vector3(tree.x,18,tree.z);
    this.home=new Vector3(tree.x+34,42,tree.z+64);
    audio.beginFinale();
  }
  update(now=performance.now()){
    const elapsed=(now-this.start)/1000-FADE_SECONDS;
    const clock=elapsed<0 ? undefined : this.audio.creditsClock(elapsed);
    flyover(clock ? clock.seconds/clock.duration : 0,this.camera,this.focus,this.home,this.anchor);
    if(!clock)return false;
    this.roll(clock.seconds,clock.duration);
    return clock.seconds>=clock.duration;
  }
  dispose(){this.audio.endFinale();}
}

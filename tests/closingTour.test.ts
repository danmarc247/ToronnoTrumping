// @vitest-environment jsdom
import {describe,expect,it,vi} from 'vitest';
import {Vector3} from 'three';
import {ClosingTour,CreditsReplay,flyover} from '../src/scene/ClosingTour';
import {endingCast,makeCredits} from '../src/ui/endingCast';
import {FADE_SECONDS} from '../src/audio/FinaleScore';

describe('final aerial tour',()=>{
  it('reserves the opening for the existing cues and all four captions, then follows the song clock',()=>{
    const audio={beginFinale:vi.fn(),playFireBurst:vi.fn(),playDaylightEndingChoir:vi.fn(),
      creditsClock:vi.fn(()=>({seconds:0,duration:210.105})),endFinale:vi.fn()};
    const captions=vi.fn(),credits=vi.fn();
    const tour=new ClosingTour(audio,captions,credits);
    const origin=performance.now()+FADE_SECONDS*1000;
    tour.update(origin-500);
    expect(audio.beginFinale).toHaveBeenCalledOnce();
    expect(audio.playFireBurst).not.toHaveBeenCalled();
    for(const seconds of [.1,3.2,12.2,21.2,30.2,38.9]) tour.update(origin+seconds*1000);
    expect(audio.playFireBurst).toHaveBeenCalledOnce();
    expect(audio.playDaylightEndingChoir).toHaveBeenCalledOnce();
    expect(captions.mock.calls.flat()).toEqual([0,1,2,3]);
    expect(credits).not.toHaveBeenCalled();
    expect(tour.update(origin+39100)).toBe(false);
    audio.creditsClock.mockReturnValue({seconds:210,duration:210.105});
    expect(tour.update(origin+300000)).toBe(false);
    audio.creditsClock.mockReturnValue({seconds:210.105,duration:210.105});
    expect(tour.update(origin+300016)).toBe(true);
    tour.dispose();
    expect(audio.endFinale).toHaveBeenCalledOnce();
  });

  it('replays the score from the tree without the opening cues or story beats',()=>{
    const audio={beginFinale:vi.fn(),creditsClock:vi.fn(()=>({seconds:0,duration:210})),endFinale:vi.fn()};
    const roll=vi.fn();
    const replay=new CreditsReplay(audio,{x:-20,z:-34},roll);
    const now=performance.now();
    expect(replay.update(now)).toBe(false);
    expect(audio.creditsClock).not.toHaveBeenCalled();
    expect(replay.focus.toArray()).toEqual([-20,18,-34]);
    replay.update(now+2000);
    expect(roll).toHaveBeenCalledWith(0,210);
    audio.creditsClock.mockReturnValue({seconds:210,duration:210});
    expect(replay.update(now+212000)).toBe(true);
    replay.dispose();
    expect(audio.endFinale).toHaveBeenCalledOnce();
  });

  it('holds white across separate frames even after a stalled render',()=>{
    const audio={beginFinale:vi.fn(),playFireBurst:vi.fn(),playDaylightEndingChoir:vi.fn(),
      creditsClock:vi.fn(),endFinale:vi.fn()};
    const events:(number|string)[]=[];
    const tour=new ClosingTour(audio,undefined,undefined,{
      white:value=>events.push(value),swap:()=>events.push('swap')
    });
    const now=performance.now()+5000;
    tour.update(now);
    expect(events).toEqual([1]);
    tour.update(now+500);
    expect(events).toEqual([1,'swap']);
    tour.update(now+516);
    expect(events.at(-1)).toBe(1);
    tour.update(now+2500);
    expect(events.at(-1)).toBe(0);
    expect(events.filter(e=>e==='swap')).toHaveLength(1);
  });

  it('starts and ends on Dillon, covers all four edges and never jumps between shots',()=>{
    const home=new Vector3(-4,22,32),cam=new Vector3(),target=new Vector3(),prev=new Vector3();
    const xs:number[]=[],zs:number[]=[];
    for(let i=0;i<=2100;i++){
      flyover(i/2100,cam,target,home);
      if(i===0 || i===2100)expect(cam.distanceTo(home)).toBeLessThan(.001);
      if(i<=50 || i>=2050){
        expect(cam.x).toBeCloseTo(home.x);
        expect(cam.z).toBeCloseTo(home.z);
      }
      if(i===50 || i===2050) expect(cam.y).toBeGreaterThan(50);
      if(i) expect(cam.distanceTo(prev)).toBeLessThan(6);
      prev.copy(cam);
      xs.push(target.x);
      zs.push(target.z);
    }
    expect(Math.max(...xs)).toBeGreaterThan(280);
    expect(Math.min(...xs)).toBeLessThan(-280);
    expect(Math.min(...zs)).toBeLessThan(-240);
    expect(Math.max(...zs)).toBeGreaterThan(140);
  });

  it('keeps every cast member once and gives the last reveal to Crowley',()=>{
    const cast=endingCast();
    expect(cast.length).toBeGreaterThanOrEqual(231);
    expect(new Set(cast.map(c=>c.id)).size).toBe(cast.length);
    expect(cast.at(-1)).toMatchObject({role:'The Ghost of Uncle Al',actor:'Aleister Crowley'});
    expect(cast.filter(c=>c.actor==='Dillon')).toHaveLength(10);
    expect(cast.filter(c=>c.actor==='Toronto Local')).toHaveLength(17);
    expect(cast.find(c=>c.role==='Modest Mouse')?.actor).toBe('Modest Mouse');
    const host=document.createElement('div');
    const update=makeCredits(host);
    for(const {role} of cast) expect(host.textContent).toContain(role);
    const panel=host.firstElementChild as HTMLElement;
    update(14.99,210);
    expect(panel.style.opacity).toBe('0');
    update(18,210);
    expect(panel.style.opacity).toBe('1');
    expect(host.textContent?.indexOf('The Ghost of Uncle Al')).toBeLessThan(host.textContent!.indexOf('Technical credits'));
    const aside=host.querySelector('p.credits-aside')!;
    expect(aside.previousElementSibling?.textContent).toBe('Anthropic Fable 5.2');
    expect(aside.textContent).toBe('Somewhat Limited Creative Control');
    expect(aside.nextElementSibling?.textContent).toBe('Coalbucket');
    update(210,210);
    expect(panel.style.opacity).toBe('0');
  });
});

it('isolates the song, starts it only once and fades the game bus back on exit', async()=>{
  const { FinaleScore } = await import('../src/audio/FinaleScore');
  const source={connect:vi.fn(),disconnect:vi.fn(),start:vi.fn(),stop:vi.fn(),buffer:null};
  const gain={value:1,cancelScheduledValues:vi.fn(),setValueAtTime:vi.fn(),linearRampToValueAtTime:vi.fn()};
  const ctx={
    state:'running',currentTime:3,createGain:()=>({connect:vi.fn(),disconnect:vi.fn()}),
    createBufferSource:()=>source,decodeAudioData:async()=>({duration:210.105})
  };
  vi.stubGlobal('fetch',vi.fn(async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(4)})));
  try {
    const score=new FinaleScore(ctx as unknown as AudioContext,{gain} as unknown as GainNode,{} as AudioNode);
    expect(gain.linearRampToValueAtTime).toHaveBeenCalledWith(0,3+FADE_SECONDS);
    await new Promise(done=>setTimeout(done,0));
    ctx.currentTime=38;
    expect(score.clock(0)).toEqual({seconds:0,duration:210.105});
    expect(score.intro.disconnect).toHaveBeenCalled();
    ctx.currentTime=53;
    expect(score.clock(16).seconds).toBe(15);
    expect(source.start).toHaveBeenCalledOnce();
    expect(gain.linearRampToValueAtTime).toHaveBeenCalledOnce();
    score.dispose();
    expect(source.stop).toHaveBeenCalledOnce();
    expect(gain.linearRampToValueAtTime).toHaveBeenLastCalledWith(1,54.8);
  } finally { vi.unstubAllGlobals(); }
});

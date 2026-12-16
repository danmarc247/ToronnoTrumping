import { resolveAssetUrl } from '../utils/assetUrl';

export const SONG_SECONDS = 210;
export const FADE_SECONDS = 1.25;

// Preload during the four captions. The source and the tour share the same audio clock.
export class FinaleScore {
  private buffer?: AudioBuffer;
  private source?: AudioBufferSourceNode;
  private start?: number;
  private disposed = false;
  private loading = true;
  private waitSince?: number;
  private abort = new AbortController();
  readonly intro: GainNode;
  readonly song: GainNode;

  constructor(private ctx:AudioContext, private gate:GainNode, output:AudioNode) {
    this.intro = ctx.createGain();
    this.song = ctx.createGain();
    this.intro.connect(output);
    this.song.connect(output);
    this.fadeWorld(0, FADE_SECONDS);
    void this.load();
  }

  private async load() {
    try {
      const res = await fetch(resolveAssetUrl('./audio/endsong.mp3'),{signal:this.abort.signal});
      if (!res.ok) throw new Error(String(res.status));
      const decoded = await this.ctx.decodeAudioData(await res.arrayBuffer());
      if (!this.disposed) this.buffer = decoded;
    } catch (err) {
      if (!this.disposed) console.warn('End song unavailable. Running silent credits.',err);
    } finally { this.loading = false; }
  }

  private fadeWorld(level:number, duration:number) {
    const gain=this.gate.gain, now=this.ctx.currentTime;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(gain.value,now);
    gain.linearRampToValueAtTime(level,now+duration);
  }

  clock(fallback:number) {
    const now=this.ctx.currentTime;
    if(this.start===undefined) {
      this.intro.disconnect();
      this.waitSince ??= fallback;
      if(this.loading && fallback-this.waitSince<5) return {seconds:0,duration:SONG_SECONDS};
      this.start=now;
      if(this.buffer && this.ctx.state==='running'){
        this.source=this.ctx.createBufferSource();
        this.source.buffer=this.buffer;
        this.source.connect(this.song);
        this.source.start(now);
      } else {
        this.abort.abort();
      }
    }
    return this.source
      ? {seconds:now-this.start,duration:this.source.buffer!.duration}
      : {seconds:fallback-this.waitSince!,duration:SONG_SECONDS};
  }

  dispose() {
    this.disposed=true;
    this.abort.abort();
    this.source?.stop();
    this.source?.disconnect();
    this.intro.disconnect();
    this.song.disconnect();
    this.buffer=undefined;
    this.fadeWorld(1,1.8);
  }
}

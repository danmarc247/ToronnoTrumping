// Both the street surface and the transparent horizon skirt cross the piers.
// Use world metres and the same clock to keep the highlights in phase.
export const LAKE_WAVES_GLSL = /* glsl */ `
  // Smooth, non-tiled wind patches. Hash four lattice corners together.
  float lakeWind(vec2 q) {
    vec2 cell = floor(q);
    vec2 f = fract(q);
    f = f*f*(3.0-2.0*f);
    vec4 h = fract(dot(cell,vec2(.1031,.11369)) + vec4(0.,.1031,.11369,.21679));
    h *= h+33.33;
    h = fract(h*(h+17.17));
    return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
  }
  vec3 lakeWaves(vec2 p, float shoreDistance, float time, float daylight, float viewDistance) {
    // Long oblique swell modulates the shorter, faster wind ripples. Suppress
    // subpixel crests at orbit without derivatives or extra texture samples.
    float gust = lakeWind(p*vec2(.048,.089)+time*vec2(.023,.037));
    float detail = 1.0 - smoothstep(48.0,204.0,viewDistance);
    float swell = sin(dot(p,vec2(.083,.323))+.92*time+3.1*gust);
    float crossSea = sin(dot(p,vec2(-.219,.511))+1.16*time+swell-2.7*gust);
    float chop = sin(dot(p,vec2(.37,1.92))+2.01*time+1.81*crossSea+5.0*gust);
    float wind = sin(dot(p,vec2(-.61,3.78))+2.69*time+2.4*swell+chop);
    float wave = .39*swell+.27*crossSea+detail*(.19*chop+.09*wind);
    float facet = .36*crossSea+.24*swell+detail*(.38*chop+.31*wind);
    float flecks = 0.0;
    if(detail>.01) {
      float ripple = lakeWind(p*vec2(.63,2.1)+vec2(crossSea-time*.31,time*1.25+chop*.39));
      facet += detail*(ripple-.5)*(.53+.81*gust);
      flecks = detail*smoothstep(.64,.92,ripple)*smoothstep(.19,.62,facet);
    }
    float crest = smoothstep(.34,.95,facet)*(.32+.68*gust);
    float depth = smoothstep(2.0, 145.0, shoreDistance);
    vec3 night = mix(vec3(0.043,0.094,0.155), vec3(0.019,0.037,0.084), depth);
    vec3 day = mix(vec3(0.105,0.52,0.63), vec3(0.074,0.29,0.49), depth);
    vec3 water = mix(night,day,daylight) * (.8+.34*gust+.36*wave);
    water += mix(vec3(.016,.052,.059),vec3(.035,.12,.1),daylight) * gust*(1.0-depth);
    float moonX = (p.x + 35.0 + 9.0*crossSea) / (48.0 + 110.0*depth);
    float moon = 1.0 / (1.0 + moonX*moonX);
    water += mix(vec3(0.34,0.47,0.64),vec3(0.65,0.76,0.78),daylight)
      * (crest + flecks*.73) * (0.18 + 0.56*moon + 0.16*daylight);

    // Reflections of the paired amber lanterns on the fifteen 48 m pier bays.
    float along = p.y - 152.5;
    float offset = abs(mod(p.x + 24.0 + (swell + crossSea)*.71 + detail*.56*wind, 48.0) - 24.0);
    float spread = 1.05 + abs(along)*0.15;
    float flare = 1.0 - smoothstep(0.0,spread,abs(offset-2.4));
    flare *= 1.0 - smoothstep(0.0,26.0,abs(along));
    flare *= 1.0 - smoothstep(340.0,352.0,abs(p.x));
    water += vec3(0.61,0.31,0.11) * flare * (.08 + .71*crest + .45*flecks + .12*gust) * (1.0-daylight);
    return water;
  }
`;

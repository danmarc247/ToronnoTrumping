// Both the street surface and the transparent horizon skirt cross the piers.
// Use world metres and the same clock to keep the highlights in phase.
export const LAKE_WAVES_GLSL = /* glsl */ `
  vec3 lakeWaves(vec2 p, float shoreDistance, float time, float daylight, float viewDistance) {
    // Long oblique swell modulates the shorter, faster wind ripples. Suppress
    // subpixel crests at orbit without derivatives or extra texture samples.
    float swell = sin(dot(p, vec2(0.083, 0.323)) + 0.92*time);
    float crossSea = sin(dot(p, vec2(-0.219, 0.511)) + 1.16*time + swell);
    float detail = 1.0 - smoothstep(48.0, 204.0, viewDistance);
    float chop = sin(dot(p, vec2(0.37, 1.92)) + 2.01*time + 1.81*crossSea);
    float wind = sin(dot(p, vec2(-0.61, 3.78)) + 2.69*time + 2.4*swell + chop);
    float wave = 0.49*swell + 0.31*crossSea + detail*(0.13*chop + 0.07*wind);
    float facet = 0.46*crossSea + 0.24*swell + detail*(0.44*chop + 0.31*wind);
    float crest = smoothstep(0.46, 0.92, facet);
    float depth = smoothstep(2.0, 145.0, shoreDistance);
    vec3 night = mix(vec3(0.043,0.094,0.155), vec3(0.019,0.037,0.084), depth);
    vec3 day = mix(vec3(0.105,0.52,0.63), vec3(0.074,0.29,0.49), depth);
    vec3 water = mix(night,day,daylight) * (1.0 + 0.36*wave);
    float moonX = (p.x + 35.0 + 9.0*crossSea) / (48.0 + 110.0*depth);
    float moon = 1.0 / (1.0 + moonX*moonX);
    water += mix(vec3(0.34,0.47,0.64),vec3(0.65,0.76,0.78),daylight)
      * crest * (0.18 + 0.56*moon + 0.16*daylight);

    // Reflections of the paired amber lanterns on the fifteen 48 m pier bays.
    float along = p.y - 152.5;
    float offset = abs(mod(p.x + 24.0 + (swell + crossSea)*0.84, 48.0) - 24.0);
    float spread = 1.05 + abs(along)*0.15;
    float flare = 1.0 - smoothstep(0.0,spread,abs(offset-2.4));
    flare *= 1.0 - smoothstep(0.0,26.0,abs(along));
    flare *= 1.0 - smoothstep(340.0,352.0,abs(p.x));
    water += vec3(0.61,0.31,0.11) * flare * (0.16 + 0.84*crest) * (1.0-daylight);
    return water;
  }
`;

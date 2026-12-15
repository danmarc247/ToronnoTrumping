// The tram GLB's wheel treads are centred about 6000 units either side
// of the axle midpoint over 27978 units of model height. All three routes
// share the same 3.25m rendered height and the same physical rail gauge.
export const TRAM_HEIGHT = 3.25;
export const HALF_GAUGE = Number((6000 / 27978 * TRAM_HEIGHT).toFixed(3));
export const EW_TRAM_CENTERS = [24, 50, 112];
export const NS_TRAM_CENTERS = [-196, -148, -56, 144, 196];
export const railOffsets = (centers: number[]) =>
  centers.flatMap(center => [center - HALF_GAUGE, center + HALF_GAUGE]);

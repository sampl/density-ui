import asterLabsVolumeSeries from "../../../../../../examples/src/data/aster-labs-volume-series.json";

export const asterLabsVolumeSamples = asterLabsVolumeSeries.map(
  ({ value }) => value,
);

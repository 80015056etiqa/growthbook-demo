// small helper to inspect available features in console
export function debugPrint(gb) {
  console.log("Features:", gb.getFeatures ? gb.getFeatures() : "getFeatures not available");
  try {
    console.log("Eval:", gb.evalFeature ? gb.evalFeature("test-motor-insurence") : "evalFeature not available");
  } catch (e) {
    console.warn(e);
  }
}

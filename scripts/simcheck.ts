import { SimHand } from '../src/core/simHand';
import { Normalizer } from '../src/core/normalizer';

const sim = new SimHand();
const n = new Normalizer();
n.setViewport(390, 844);
n.setVideoAspect(4 / 3);
for (let t = 0; t <= 9000; t += 500) {
  const hands = sim.update(t + 1);
  const pts = hands[0].pts;
  const f = n.normalize(hands[0]);
  console.log(t, 'p0', pts[0].toFixed(3), pts[1].toFixed(3), 'p9', pts[27].toFixed(3), pts[28].toFixed(3), 'p12', pts[36].toFixed(3), pts[37].toFixed(3), 'ext', f.extension.toFixed(3), 'palm', f.palmSize.toFixed(4));
}

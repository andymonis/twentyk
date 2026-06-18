import { setText } from "../../shared/dom.js";
import { nowTimeLabel } from "../../shared/format.js";

function tick() {
  setText("#clock", nowTimeLabel());
}

tick();
setInterval(tick, 1000);

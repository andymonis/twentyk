import { qs, setText } from "../../shared/dom.js";

const start = Date.now();

function render() {
  const seconds = Math.floor((Date.now() - start) / 1000);
  setText("#elapsed", `${seconds}s`);
}

qs("#reset")?.addEventListener("click", () => {
  location.reload();
});

render();
setInterval(render, 1000);

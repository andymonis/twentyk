export function qs(selector, root = document) {
  return root.querySelector(selector);
}

export function setText(selector, value, root = document) {
  const el = qs(selector, root);
  if (!el) return;
  el.textContent = value;
}

export function pad2(value) {
  return String(value).padStart(2, "0");
}

export function nowTimeLabel(date = new Date()) {
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
}

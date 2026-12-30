import posts from "./posts.json";
export const base = "https://kau.ac.kr/kaulife/";
/** @type {import("../types/chat").Notice} */
const challenge = [
  1,
  "2026 KAU AI Builders Challenge 공모전 개최 안내",
  "notice.php?code=s1101&mode=read&seq=11579",
];

/** @returns {import('../types/chat').Notice[]} */
export function getNotices() {
  return [challenge, ...posts.filter((post) => !post[2].endsWith("=11579"))];
}
export { challenge };

// ============================================================
// 中英文切換（輕量入口）
// 預設中文介面不載入英文詞典；切換為英文時才按需載入 i18n-en.js。
// ============================================================

const KEY = "itp-lang";
export const lang = (() => {
  try { return localStorage.getItem(KEY) === "en" ? "en" : "zh"; } catch { return "zh"; }
})();
export const isEn = lang === "en";

export function setLang(l) {
  try { localStorage.setItem(KEY, l); } catch { /* 無法儲存時只影響本次 */ }
  location.reload();
}

export const WEEKDAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const en = isEn ? await import("./i18n-en.js?v=202612141745") : null;

/** 翻譯一段文字（中文介面時原樣返回） */
export const tr = (text) => (en ? en.tr(text) : text);
export const t = tr;

export function startI18n() {
  document.documentElement.lang = isEn ? "en" : "zh-Hant-HK";
  if (en) en.startEnI18n();
}

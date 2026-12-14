// 程式載入或執行失敗時，在頁面上顯示原因（而不是空白頁）
(function () {
  function show(msg) {
    var el = document.getElementById("loading") || document.getElementById("load-fail");
    if (!el) {
      el = document.createElement("div");
      el.id = "load-fail";
      el.className = "loading";
      document.body.insertBefore(el, document.body.firstChild.nextSibling);
    }
    el.innerHTML = "系統未能載入：" + String(msg).replace(/</g, "&lt;") +
      "<br>請按 Ctrl + Shift + R（Mac：Cmd + Shift + R）重新整理，或關閉此分頁後重新開啟。如仍未能解決，請把這段文字截圖告訴IT組。";
  }
  window.__showLoadError = show;
  // 程式檔下載失敗（例如 404）
  window.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t !== window) {            // 資源載入失敗：只理會程式檔（字型、圖片失敗不影響使用）
      if (t.tagName === "SCRIPT") show("未能下載程式檔 " + (t.src || ""));
      return;
    }
    show(e.message || "程式錯誤");
  }, true);
  window.addEventListener("unhandledrejection", function (e) { show((e.reason && e.reason.message) || "程式錯誤"); });
  // 15 秒後仍未顯示任何內容
  setTimeout(function () {
    var main = document.getElementById("main"), gate = document.getElementById("gate");
    if (document.getElementById("loading") || (main && main.hidden && gate && gate.hidden)) show(window.__commonLoaded ? "連接登入服務時間過長，請檢查網絡連線" : "程式檔下載時間過長，請檢查網絡連線");
  }, 15000);
})();

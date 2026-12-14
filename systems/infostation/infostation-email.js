import { fmtDate, isEn } from "../../assets/js/common.js?v=202612141745";
import { adminMail } from "../../assets/js/notify.js?v=202612141745";
import { INFO, deviceWithPlace } from "./infostation-config.js?v=202612141745";

export function slotText(s) {
  return s.startDate === s.endDate
    ? `${fmtDate(s.startDate)} ${s.startTime} - ${s.endTime}`
    : `${fmtDate(s.startDate)} ${s.startTime} ${isEn ? "–" : "至"} ${fmtDate(s.endDate)} ${s.endTime}`;
}

/** 樂天資訊站通知（新申請寄給管理員；審批／取消結果寄給老師並 CC 管理員）；kind：new、approved、rejected、cancelled */
export function buildInfoEmail(r, kind, note = "", actor = "") {
  const email = r.applicantEmail || r.email;
  return adminMail({
    tag: "樂天資訊站",
    title: INFO.title,
    kind,
    who: r.applicantName,
    actor,
    note,
    path: "systems/infostation/admin.html",
    userPath: "systems/infostation/index.html#mine",
    rows: [
      ["申請人", `${r.applicantName}（${email}）`],
      ["活動名稱", r.activity],
      ["器材", deviceWithPlace(r)],
      ["日期及時間", (r.slots || []).map(slotText).join("\n")],
      ["顯示資料", r.content || "—"],
    ],
  });
}

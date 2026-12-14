import { fmtDate } from "../../assets/js/common.js?v=202612141745";
import { adminMail } from "../../assets/js/notify.js?v=202612141745";
import { PRINT } from "./print-config.js?v=202612141745";

/** 彩色列印限額通知（新申請寄給管理員；審批結果寄給老師並 CC 管理員）；kind：new、approved、rejected */
export function buildPrintEmail(r, kind, note = "", actor = "") {
  const email = r.applicantEmail || r.email;
  return adminMail({
    tag: "彩色列印限額",
    title: PRINT.title,
    kind,
    who: r.applicantName,
    actor,
    note,
    path: "systems/print/admin.html",
    userPath: "systems/print/index.html#mine",
    rows: [
      ["申請人", r.applicantName],
      ["申請人電郵", email],
      ...(email !== r.email ? [["提交者", r.email]] : []),
      ["申請日期", fmtDate(r.date)],
      ...(r.remarks ? [["備註", r.remarks]] : []),
    ],
  });
}

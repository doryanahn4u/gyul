// 귤 주문 기록용 Google Apps Script
// 사용법: script.google.com 에서 새 프로젝트에 이 코드를 붙여 넣고
// 배포 > 새 배포 > 유형 "웹 앱", 실행 계정 "나", 액세스 권한 "모든 사용자"로 배포합니다.
// 배포 후 나오는 웹 앱 URL을 index.html 의 recordUrl 에 넣습니다.

var SHEET_ID = "13Vy_J2MoiLhsieKvvAKEgM1sexkYUgqHqHu45Kfd5eM"; // 귤 주문 장부 스프레드시트
var NOTIFY_EMAILS = "doryan.iro@gmail.com"; // 주문이 들어올 때 메일로도 받으려면 주소를 적습니다. 예: "a@example.com,b@example.com"
var HEADERS = ["기록 시각", "주문번호", "상자 수", "금액", "주문자", "주문자 연락처", "입금자명", "받는 분", "받는 분 연락처", "주소", "메모", "진행 상태"];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var o = JSON.parse(e.postData.contents);
    var clip = function (v, n) { return String(v == null ? "" : v).slice(0, n); };
    var id = clip(o.id, 20);
    if (!/^G\d{4}-\d{4}$/.test(id)) return out("bad id");
    var qty = Math.max(1, Math.min(99, parseInt(o.qty, 10) || 1));
    var ss = SpreadsheetApp.openById(SHEET_ID);
    var sh = ss.getSheetByName("주문") || ss.insertSheet("주문");
    if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
    var row = [new Date(), id, qty, qty * 25000, clip(o.oName, 40), clip(o.oPhone, 20), clip(o.payer, 40),
      clip(o.rName, 40), clip(o.rPhone, 20), clip(o.addr, 200), clip(o.memo, 200), "주문서 작성"];
    var target = sh.getLastRow() + 1;
    if (sh.getLastRow() > 1) {
      var ids = sh.getRange(2, 2, sh.getLastRow() - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) if (ids[i][0] === id) { target = i + 2; row[11] = sh.getRange(target, 12).getValue() || row[11]; break; }
    }
    // 글자 칸은 일반 텍스트 서식으로 저장해 전화번호 앞자리 0과 수식 입력을 막습니다.
    sh.getRange(target, 5, 1, 8).setNumberFormat("@");
    sh.getRange(target, 2).setNumberFormat("@");
    sh.getRange(target, 1, 1, row.length).setValues([row]);
    if (NOTIFY_EMAILS) {
      MailApp.sendEmail(NOTIFY_EMAILS, "[귤 주문] " + id + " / 10kg " + qty + "상자",
        "주문자: " + row[4] + " " + row[5] + "\n받는 분: " + row[7] + " " + row[8] + "\n주소: " + row[9] + "\n메모: " + row[10] + "\n금액: " + row[3] + "원");
    }
    return out("ok");
  } catch (err) {
    return out("error");
  } finally {
    lock.releaseLock();
  }
}
function out(t) { return ContentService.createTextOutput(t); }

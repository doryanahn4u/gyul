# Dr. Doryan의 연결: 새먹는 나무에서 딴 귤

서귀포 표선면 귤농장 귤 10kg 주문 페이지입니다. 파일 하나(`index.html`)로 동작하며 서버가 필요 없습니다.

## GitHub Pages로 무료 공개하기

1. GitHub에서 새 저장소를 만듭니다(Public).
2. `index.html`을 저장소 최상위에 올립니다(Add file > Upload files).
3. Settings > Pages > Source에서 `Deploy from a branch`, Branch는 `main`, 폴더는 `/ (root)`를 고르고 Save를 누릅니다.
4. 1~2분 뒤 `https://<아이디>.github.io/<저장소 이름>/` 주소로 열립니다.

## 정보 수정

`index.html` 아래쪽 `const CFG = { ... }`에서 농장 이름, 연락처, 계좌, 가격을 고칩니다.

## 화면

- `#home` 홈, `#products` 상품, `#product-10kg` 상세, `#order` 주문서
- `#manage` 배송자, 관리자 장부(기기별 저장)

## 주문 자동 기록 (Google 스프레드시트)

1. Google 스프레드시트를 새로 만듭니다.
2. 확장 프로그램 > Apps Script에 `Code.gs` 내용을 붙여 넣습니다.
3. 배포 > 새 배포 > 유형 "웹 앱", 실행 계정 "나", 액세스 권한 "모든 사용자"로 배포하고 웹 앱 URL을 복사합니다.
4. `index.html`의 `recordUrl: ""`에 그 URL을 넣고 다시 올립니다.

고객이 주문서를 완성하면 스프레드시트 "주문" 시트에 한 줄씩 기록됩니다. `Code.gs`의 `NOTIFY_EMAILS`에 메일 주소를 넣으면 주문마다 메일도 옵니다.

# 리버센 갱신 절차

리버센 수정 요청을 완료할 때마다 barodaum-cmd/rivercenmoim의 최신 main을 기준으로 작업한다.
수정한 소스와 관련 이미지 파일을 한 커밋에 포함한다. 공개용과 주민용의 공통 변경은 두 곳 모두 검토한다.
site에는 공개 승인된 사진만 유지한다. 주민용 원본과 지도는 community에서 관리한다. 실제 DB와 비밀키는 커밋하지 않는다.
node check.mjs와 community의 npm run build, npm run validate를 실행한다.
저장소 공개 범위를 유지하고 변경을 main에 병합한다. 직접 쓰기가 제한되면 PR을 생성하고 필수 검사를 거쳐 병합한다.
충돌 또는 검증 실패 시 강제 푸시하지 않는다. 원격 main의 커밋과 변경 경로를 확인하고 결과를 알린다.

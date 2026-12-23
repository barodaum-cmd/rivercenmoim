# rivercen_design

리버센 공간 아카이브 디자인 시안입니다. 운영 홈페이지는 main 브랜치의 site에서 배포합니다. 이 시안을 독립적으로 유지하려면 main에 병합하지 마세요.

## 로컬 미리보기

저장소 루트에서 아래 명령으로 실행한 뒤 http://localhost:8000 을 엽니다. 주민용은 site 대신 community를 지정합니다. 각 폴더가 웹 루트입니다.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory site
```

각 폴더에서 index.html은 섹션과 워드마크, studio.css는 반응형 레이아웃, app.js의 subjects와 featured는 분류와 첫 화면 사진 순서를 관리합니다.

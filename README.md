# ezledview PRO

LED 전광판 조달 견적, 등급 비교, 자동 추천, 출력/PDF, XLSX 견적서 생성을 위한 단일 HTML 앱입니다.

## 바로 실행

1. 이 폴더의 `index.html`을 브라우저에서 엽니다.
2. GitHub Pages에 올릴 때는 이 폴더 전체를 저장소 루트에 배치합니다.
3. 별도 서버, DB, 빌드 과정 없이 정적 호스팅으로 실행됩니다.

## 주요 기능

- 조달품목 기준 등급 비교와 실데이터 기반 자동 추천
- 모든 견적 금액 VAT 포함 기준 표시
- 출력/PDF에 필요한 요약 견적 영역만 정리 출력
- 정상적인 `.xlsx` 견적서 생성
- 영업사원을 위한 제안 포인트와 수주 확률 향상 팁 제공

## GitHub Pages 배포

자세한 절차는 `DEPLOY_GITHUB_PAGES.md`를 참고하세요.

## 사용자 매뉴얼

- Markdown: `manual/ezledview-user-manual.md`
- Word: `manual/ezledview-user-manual.docx`
- PDF: `manual/ezledview-user-manual.pdf`

매뉴얼을 다시 생성하려면 Node.js가 설치된 환경에서 아래 명령을 실행합니다.

```powershell
npm run build:manual
```

또는:

```powershell
node tools/build-manual-docs.mjs
```

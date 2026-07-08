# GitHub Pages 배포 안내

## 1. 저장소 준비

1. GitHub에서 새 저장소를 만듭니다.
2. `ezledview-github-pages` 폴더 안의 파일을 저장소 루트에 업로드합니다.
3. 최소 필수 파일은 `index.html`, `.nojekyll`, `README.md`, `manual/` 폴더입니다.

## 2. Pages 활성화

1. GitHub 저장소의 `Settings`로 이동합니다.
2. 왼쪽 메뉴에서 `Pages`를 선택합니다.
3. `Build and deployment` 항목에서 `Deploy from a branch`를 선택합니다.
4. Branch는 `main`, Folder는 `/ (root)`로 지정합니다.
5. `Save`를 누르면 몇 분 후 공개 URL이 생성됩니다.

## 3. 운영 체크리스트

- `index.html`이 저장소 루트에 있어야 첫 화면으로 열립니다.
- 파일명은 영문 소문자와 하이픈 중심으로 유지하면 배포 문제가 줄어듭니다.
- 앱은 정적 HTML 구조라 별도 백엔드나 DB가 필요 없습니다.
- 브라우저 저장 데이터가 필요한 경우 사용자의 로컬 브라우저 저장소를 사용합니다.
- 조달 단가와 모델 DB를 수정한 뒤에는 출력, XLSX, 추천 결과를 한 번씩 확인하세요.

## 4. 업데이트 방법

1. 로컬에서 `index.html`을 수정합니다.
2. 브라우저에서 추천, 출력, XLSX 다운로드를 확인합니다.
3. 수정된 파일을 GitHub에 커밋하고 푸시합니다.
4. Pages 배포가 완료된 뒤 공개 URL에서 다시 확인합니다.

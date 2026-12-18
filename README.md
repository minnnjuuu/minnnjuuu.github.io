# minnnjuuu portfolio

Figma의 노트 디자인을 바탕으로 만든 Jekyll 포트폴리오와 기술 기록 아카이브입니다.

## 실행

Ruby와 Bundler를 설치한 뒤 프로젝트 폴더에서 실행하세요.

```bash
bundle install
bundle exec jekyll serve
```

브라우저에서 `http://localhost:4000`으로 접속합니다. 하위 경로에 배포할 때는 `_config.yml`의 `baseurl`을 설정하세요.

## 구성

- `index.html`: 포트폴리오 본문
- `notes/index.html`: Field Log 아카이브
- `_posts/`: 아카이브에 표시할 Jekyll 글과 본문. 새 글은 `YYYY-MM-DD-2.md`, `YYYY-MM-DD-3.md`처럼 번호를 올려 저장하면 `/notes/2/`, `/notes/3/` 주소가 됩니다.
- `_layouts/`: 공통 및 글 상세 레이아웃
- `_data/tmi.yml`, `_data/competitions.yml`: 연도별 TMI와 대회 기록
- `css/style.css`, `js/`, `img/ver2/`: 스타일, 인터랙션과 디자인 리소스

글 본문의 `##`과 `###` 제목은 번호와 목차가 자동으로 생성됩니다. 이미지의 대체 텍스트는 단독 이미지 아래에 캡션으로 표시됩니다. `writeup` 머리말을 넣으면 기록 카드가 표시됩니다.

방문 통계는 `_config.yml`의 GoatCounter 사이트를 사용합니다. GoatCounter 사이트 설정에서 방문자 카운터 공개를 켜야 표시됩니다. TODAY는 GoatCounter 공개 카운터의 UTC 날짜 기준이며, 수치는 최대 4시간 캐시될 수 있습니다.

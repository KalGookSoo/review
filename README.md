# 모두의 리뷰

음식부터 전자기기까지, 직접 경험한 이야기를 나누는 리뷰 커뮤니티입니다. 공유 백엔드 [seesaw-api](https://github.com/KalGookSoo/seesaw)를 사용하는 Next.js 웹앱이며, 운영 도메인은 `review.seesaw.me.kr`입니다.

## 프로젝트 구성

Seesaw는 하나의 API로 여러 사이트를 운영합니다. 이 저장소는 그중 "모두의 리뷰" 사이트의 사용자 웹앱입니다.

| 저장소 | 역할 |
| --- | --- |
| seesaw (seesaw-api) | 사이트·카테고리·게시글·댓글·추천·알림 API |
| seesaw-console | 백오피스. 사이트 정보와 카테고리(정보 구조)·권한 관리 |
| review (이 저장소) | 모두의 리뷰 사용자 웹앱 |
| seesaw-web-v2, fitness | 다른 사이트의 사용자 웹앱 |

## 주요 기능

- 네이버 로그인(OAuth 2.0). 최초 로그인 시 이 사이트 회원으로 자동 가입됩니다. (구현됨)
- 카테고리별 리뷰 목록·상세·작성 (예정)
- 댓글, 추천, 검색, 내 활동, 알림 (예정)

카테고리와 권한은 `seesaw-console`에서 구성합니다. 자세한 내용은 문서를 참고하세요.

- [유즈케이스](docs/use-cases.md)
- [기능명세서](docs/functional-specification.md)

## 기술 구성

Next.js 16(App Router), React 19, TypeScript, ESLint. 포트는 3001입니다.

## 로컬 실행

1. `.env.example`을 `.env.local`(또는 `.env.development`)로 복사하고 네이버 애플리케이션의 클라이언트 ID와 시크릿을 설정합니다.
2. 네이버 개발자센터에 `http://localhost:3001/oauth2/callback`을 콜백 URL로 등록합니다.
3. seesaw-api를 실행하고 로컬 DB에 `review.seesaw.me.kr` 사이트가 있는지 확인합니다.
4. `npm install` 후 `npm run dev`를 실행하고 http://localhost:3001 에 접속합니다.

네이버 인증은 서버에서 코드를 교환하고 사이트 도메인으로 식별자를 조회한 뒤 seesaw-api에 전달합니다. 최초 인증 시 API가 사용자 계정과 해당 사이트의 일반 회원 역할을 생성합니다. 기존 계정이라면 해당 사이트의 회원 역할을 추가합니다.

| 환경 변수 | 설명 |
| --- | --- |
| `SEESAW_API_BASE_URL` | seesaw-api 기본 URL (기본값 `http://localhost:9000/seesaw-api/api`) |
| `SITE_DOMAIN` | 사이트 식별 도메인 (기본값 `review.seesaw.me.kr`) |
| `NEXT_PUBLIC_NAVER_CLIENT_ID` | 네이버 클라이언트 ID |
| `NAVER_CLIENT_SECRET` | 네이버 클라이언트 시크릿 (서버 전용) |
| `NEXT_PUBLIC_NAVER_REDIRECT_URI` | 네이버 콜백 URL |

## 배포

Vercel에 위 환경 변수를 설정합니다. 운영 콜백 URL은 `https://review.seesaw.me.kr/oauth2/callback`이며 네이버 개발자센터에 등록해야 합니다. 운영 API 및 쿠키 정책과 도메인 설정을 배포 환경에서 확인하세요.

## 기여

이슈와 PR은 `.github`의 템플릿을 사용합니다. 버그는 Given/When/Then 형식으로 작성합니다.

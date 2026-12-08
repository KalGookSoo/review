# 모두의 리뷰

seesaw-api를 사용하는 Next.js 리뷰 커뮤니티입니다.

## 로컬 실행

1. `.env.example`을 `.env.local`로 복사하고 네이버 애플리케이션의 클라이언트 ID와 시크릿을 설정합니다.
2. 네이버 개발자센터에 `http://localhost:3001/oauth2/callback`을 콜백 URL로 등록합니다.
3. seesaw-api를 실행하고 로컬 DB에 `review.seesaw.me.kr` 사이트가 있는지 확인합니다.
4. `npm install` 후 `npm run dev`를 실행하고 http://localhost:3001 에 접속합니다.

네이버 인증은 서버에서 코드를 교환하고 사이트 도메인으로 식별자를 조회한 뒤 seesaw-api에 전달합니다. 최초 인증 시 API가 사용자 계정과 해당 사이트의 일반 회원 역할을 생성합니다. 기존 계정이라면 해당 사이트의 회원 역할을 추가합니다.

## 배포

Vercel에 `SEESAW_API_BASE_URL`, `SITE_DOMAIN`, `NEXT_PUBLIC_NAVER_CLIENT_ID`, `NAVER_CLIENT_SECRET`, `NEXT_PUBLIC_NAVER_REDIRECT_URI`를 설정합니다. 운영 콜백 URL은 `https://review.seesaw.me.kr/oauth2/callback`이며 네이버 개발자센터에 등록해야 합니다. 운영 API 및 쿠키 정책과 도메인 설정을 배포 환경에서 확인하세요.

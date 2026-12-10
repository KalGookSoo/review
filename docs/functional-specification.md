# 모두의 리뷰 기능명세서

상태: 초안(골격) · 작성일: 2026-12-10 · 관련 문서: [유즈케이스](use-cases.md)

이 문서는 화면 기능과 사용하는 `seesaw-api` 엔드포인트를 정리한다. API 경로는 `SEESAW_API_BASE_URL`(`.../seesaw-api/api`) 기준이다. 요청·응답 형식은 구현 시 API 문서와 대조해 확정한다. 우선순위는 P1(핵심, 먼저 구현), P2(다음 단계), P3(필요 시)이다.

## 공통 규칙

- 사이트 식별: 모든 화면은 `SITE_DOMAIN`으로 `GET /sites/by-domain/{domain}`을 조회한 사이트를 기준으로 한다. 조회 실패 시 안내 문구를 표시한다.
- 인증: 웹 토큰(`purpose=WEB`)을 HttpOnly 쿠키 `SEESAW_ACCESS_TOKEN`, `SEESAW_REFRESH_TOKEN`에 둔다. API 호출은 서버에서 `Authorization: Bearer`로 전달한다. 토큰의 사이트가 현재 사이트와 다르면 비로그인으로 처리한다.
- 인가: 표시 여부는 API 응답(capabilities 등)을 따르고, 최종 판단은 API가 한다. 401은 갱신 후 재시도, 403은 권한 안내로 처리한다.
- 카테고리 노출: 메뉴에는 노출(exposed) 카테고리만 표시한다. 읽기 권한이 없으면 목록 진입 시 안내한다.
- 민감 정보: 토큰·시크릿을 로그·화면·이슈에 남기지 않는다.

## 기능 목록

### 인증 (AUTH)

| ID | 기능 | 설명 | API | 우선순위 | 상태 |
| --- | --- | --- | --- | --- | --- |
| FR-AUTH-01 | 네이버 로그인 | 네이버 인가 요청, 콜백에서 코드 교환 후 웹 토큰 발급 | `POST /oauth2/naver/token` | P1 | 구현됨 |
| FR-AUTH-02 | 세션 갱신 | 액세스 토큰 만료 시 리프레시 토큰으로 갱신 | `POST /token/refresh` | P1 | 구현됨 |
| FR-AUTH-03 | 로그아웃 | 쿠키 삭제 후 홈 이동 | - | P1 | 구현됨 |
| FR-AUTH-04 | 내 정보 | 헤더에 닉네임 표시, 로그인 상태 확인 | `GET /me` | P1 | 일부(상태 확인만) |
| FR-AUTH-05 | 사이트 탈퇴 | 이 사이트 회원 탈퇴 | `DELETE /me` 계열(확인 필요) | P3 | 미구현 |

### 사이트·탐색 (SITE)

| ID | 기능 | 설명 | API | 우선순위 | 상태 |
| --- | --- | --- | --- | --- | --- |
| FR-SITE-01 | 사이트 정보 | 이름·설명을 홈과 메타 태그에 반영 | `GET /sites/by-domain/{domain}` | P1 | 일부 |
| FR-SITE-02 | 카테고리 메뉴 | 노출 카테고리 트리를 메뉴로 표시 | `GET /sites/by-domain/{domain}/context` 또는 `/categories`(확인 필요) | P1 | 미구현 |
| FR-SITE-03 | 홈 리뷰 모음 | 최근·인기 리뷰 요약 | `/articles` 목록 | P2 | 미구현 |

### 리뷰 (REV)

| ID | 기능 | 설명 | API | 우선순위 | 상태 |
| --- | --- | --- | --- | --- | --- |
| FR-REV-01 | 리뷰 목록 | 카테고리별 페이지 목록, 최신순 | `GET /articles` | P1 | 미구현 |
| FR-REV-02 | 리뷰 상세 | 본문, 첨부 이미지, 작성자, 작성일, 조회수 | `GET /articles/{id}` | P1 | 미구현 |
| FR-REV-03 | 리뷰 작성 | 제목·본문·이미지 첨부. `canCreate`일 때만 버튼 표시 | `GET /categories/{id}/capabilities`, `POST /articles`, `/attachments` | P1 | 미구현 |
| FR-REV-04 | 리뷰 수정 | 작성자만 | `PUT /articles/{id}` | P1 | 미구현 |
| FR-REV-05 | 리뷰 삭제 | 작성자·운영진 | `DELETE /articles/{id}` | P1 | 미구현 |
| FR-REV-06 | 리뷰 전용 항목 | 별점, 리뷰 대상(상품·장소명) 등 | 미결(API 필드 없음) | P2 | 미결 |
| FR-REV-07 | 정렬 | 최신·추천·조회순 | 확인 필요 | P2 | 미구현 |
| FR-REV-08 | 리뷰 이동 | 운영진이 다른 카테고리로 이동 | `PUT /articles/{id}/move` | P3 | 미구현 |

### 참여 (ENG)

| ID | 기능 | 설명 | API | 우선순위 | 상태 |
| --- | --- | --- | --- | --- | --- |
| FR-ENG-01 | 댓글 | 댓글 목록·작성·수정·삭제(수정은 작성자만) | `/replies` | P1 | 미구현 |
| FR-ENG-02 | 추천 | 리뷰·댓글 추천과 취소 | `/votes` | P2 | 미구현 |
| FR-ENG-03 | 신고 | 부적절한 리뷰 신고 | `POST /mail/send-to-report`(확인 필요) | P3 | 미구현 |

### 검색·내 활동·알림 (MY)

| ID | 기능 | 설명 | API | 우선순위 | 상태 |
| --- | --- | --- | --- | --- | --- |
| FR-MY-01 | 통합 검색 | 읽을 수 있는 리뷰 검색 | `GET /search` | P2 | 미구현 |
| FR-MY-02 | 내 활동 | 내 리뷰·댓글·추천 이력 | `GET /me/activity` | P2 | 미구현 |
| FR-MY-03 | 알림 | 알림 목록, 읽음 처리, 안 읽은 수 | `/notifications` | P2 | 미구현 |
| FR-MY-04 | 웹 푸시 | 브라우저 푸시 구독 | `/push`, `/notification-subscriptions` | P3 | 미구현 |

## 비기능 요구사항

| ID | 항목 | 내용 |
| --- | --- | --- |
| NFR-01 | 반응형 | 모바일 우선 레이아웃 |
| NFR-02 | SEO | 공개 리뷰는 서버 렌더링, 사이트 설정의 검색 엔진 노출 여부를 따름 |
| NFR-03 | 접근성 | 키보드 조작, 대체 텍스트, 오류 안내 `role="alert"` |
| NFR-04 | 보안 | 토큰은 HttpOnly 쿠키, 클라이언트 번들에 시크릿 미포함 |
| NFR-05 | 배포 | Vercel, 운영 도메인 `review.seesaw.me.kr` |

## 미결 사항

- 카테고리 구성과 카테고리별 권한(운영자가 `seesaw-console`에서 결정)
- FR-REV-06 리뷰 전용 항목을 본문 규칙으로 둘지 API를 확장할지
- "확인 필요"로 표시한 API 경로·형식

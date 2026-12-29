# 웹서버보안프로그래밍 · 쇼핑몰과 SNS

**로그인 전 쓴 초안은 어디에 남고, 게시한 글은 누가 수정할 수 있을까요?** 쇼핑몰과 SNS를 한 앱에 구현하면서 로그인 상태와 사용자 권한에 따라 서버가 어떤 처리를 하는지 살펴보는 수업 프로젝트입니다.

[배포 환경](https://websecprog-blackhead.vercel.app/)은 Vercel 로그인이 필요합니다. 아래 방법으로 로컬에서 실행한 뒤 `/posts`와 `/products`를 열어 보세요.

## 화면에서 코드까지

| 따라 해 볼 흐름 | 관련 코드 |
| --- | --- |
| 로그인 전 초안을 작성하고 내 초안 확인하기 | [초안](lib/drafts.ts) |
| 로그인한 뒤 내 글을 작성하고 수정하기 | [인증](auth.ts) · [게시물](lib/posts.ts) |
| 상품을 장바구니에 담고 주문 내역 확인하기 | [장바구니](lib/cart.ts) · [주문](lib/orders.ts) |
| 관리자가 신고 내역을 확인하는 과정 읽기 | [신고 관리](app/admin/reports/page.tsx) |

## 로컬 실행

Node.js 22와 npm, 실습용 MongoDB를 준비하세요. 저장소 루트에 `.env.local`을 만들고 아래 두 값을 설정합니다.

- `MONGODB_URI`에 실습 데이터베이스 연결 주소를 넣습니다.
- `AUTH_SECRET`에 로컬에서 새로 생성한 임의의 긴 문자열을 넣습니다.

```sh
npm ci
npm run dev
```

[localhost:3000](http://localhost:3000)에서 실행합니다. 실습에는 가상 데이터를 사용하고 환경 설정 파일은 커밋에서 제외하세요.

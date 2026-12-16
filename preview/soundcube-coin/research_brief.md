# Pre-Design Research Brief — Wishket #160158 (코인노래방 프랜차이즈 웹사이트 리뉴얼 디자인·퍼블리싱)

- **작성일**: 2026-12-16 18:52 KST
- **대상 공고**: 위시켓 `#160158` (`100만~200만 원`, `30일`, 코인노래방 프랜차이즈 기존 20화면 최신 리뉴얼 + 문의 버튼 시각적 강조·모바일 문의 동선 개선, 100% 온라인 미팅)
- **가상 브랜드 슬러그**: `soundcube-coin` (**사운드큐브 코인 / SoundCube**, 100% 가상 브랜드 · `--anonymous` 연락처 0건)

## 1. 해외 어워드 레퍼런스 (Awwwards / Godly)
1. **Awwwards / Godly Nightlife & Audio Brand Showcases**: 딥 미드나잇 차콜(`#0B0D17`) 배경 위 어쿠스틱 룸 실사 조명 + 고대비 코랄 마젠타(`#F43F5E`)와 앰버(`#F59E0B`) 포인트로 시선 집중도와 전환율을 동시에 극대화.
2. **High-Converting Multi-Location Franchise Funnels (Mobbin / Land-book)**: 상단 고정 CTA + 우측 퀵 문의 + 모바일 하단 2버튼 스티키 바(간편 창업문의 / 매장 찾기)로 이탈 없는 3초 문의 진입 동선.

## 2. 국내 레퍼런스 (GDWEB / 국내 프랜차이즈·엔터 수상작)
1. **GDWEB 브랜드·프랜차이즈 수상작**: 이용객 동선(전국 매장·이용요금·시설 소개)과 예비 점주 동선(창업 경쟁력·개설 절차·예상 수익·빠른 창업문의)을 명확히 분리하되 문의 CTA를 모든 화면에서 즉시 접근 가능하게 설계.
2. **국내 무인·코인노래방 리딩 브랜드 리뉴얼 트렌드**: 노후화된 게시판형 구형 홈페이지를 2026년형 반응형 사운드 쇼룸 + 6대 카테고리 20화면 IA 리뉴얼 + 원클릭 30초 간편 창업상담으로 전환.

## 3. Color Hunt 검증 60-30-10 컬러 팔레트
- **60% Dominant Base**: `#0B0D17` (미드나잇 사운드룸 차콜)
- **30% Structural Surface**: `#161B2E` / `#1E253D` (어쿠스틱 패널 카드), 보더 `rgba(244, 63, 94, 0.22)` / `#2D3554`
- **10% Accent**: 일렉트릭 코랄-마젠타 `#F43F5E` (눈에 띄는 창업·이용 문의 버튼) + 어쿠스틱 앰버 `#F59E0B` (프로모션·수익 하이라이트)

## 4. 눈누 타이포그래피 조합
- **디스플레이**: **GmarketSans** (`https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansBold.woff` / `Medium`)
- **본문**: **Pretendard** (`https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css`)
- **영문 포인트**: **Space Grotesk**

## 5. 핵심 UI/UX 아키텍처 (Architecture #2×#10 어쿠스틱 나이트 쇼룸 × 고전환 문의 퍼널)
- **문의 동선 극대화 구조**: 헤더 상시 노출 코랄 CTA + 데스크톱 우측 플로팅 30초 창업문의 도크 + **모바일 하단 2버튼 고정 바(빠른 창업문의 / 전국 매장)**!
- **기존 6대 카테고리·20화면 전체 리뉴얼 IA 맵 전환 뷰어** + **룸 수/평수별 무인 코인노래방 개설비용·예상 월 순수익 계산기** + **전국 매장 찾기·시설 갤러리·30초 간편 문의 폼**.
- 데스크톱 `pin: true` ScrollTrigger 3단계(구형 vs 리뉴얼 문의 동선 → 프리미엄 방음·음향 시설 → 창업 수익·20화면 리뉴얼 범위), `imagegen` 실사 3장 WebP 내장, 대형 SVG 0건, 1440/1280/390px overflow `0px`.

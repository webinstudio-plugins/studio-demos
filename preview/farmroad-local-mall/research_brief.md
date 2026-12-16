# Pre-Design Research Brief — Wishket #160174 (지역 특산물 웹게임 연계 입점몰·관광 정보 웹·앱 개발)

- **작성일**: 2026-12-16 18:52 KST
- **대상 공고**: 위시켓 `#160174` (`900만~1,000만 원 VAT포함`, `90일`, 계약률 100% · 평가 5.0 클라이언트, 100% 온라인 미팅, 정부지원사업)
- **가상 브랜드 슬러그**: `farmroad-local-mall` (**팜로드 마켓 / FarmRoad**, 100% 가상 브랜드 · `--anonymous` 연락처 0건)

## 1. 해외 어워드 레퍼런스 (Awwwards / Godly)
1. **Airbnb Experiences & Local Marketplaces (Awwwards / Mobbin)**: 지역 지도 탐색과 카드형 카테고리 필터, 모바일 퍼스트 바텀 시트·원클릭 예약/장바구니 연동.
2. **Duolingo / Nintendo Interactive Gamified Commerce (Godly Reference)**: 짧은 퀘스트·수확 피드백(Canvas)에서 즉각적 보상·상품 딥링크로 전환되는 리워드 루프 UX.

## 2. 국내 레퍼런스 (GDWEB / 국내 로컬 커머스·관광)
1. **GDWEB 식품·로컬 커머스 수상작 (정원백과·남도장터 벤치마킹)**: 자연 친화적 화이트+리프그린+오렌지 포인트, 산지 생산자 스토리텔링, 지역·품목 퀵 필터 및 모바일 판매자 간편 등록 UX.
2. **한국관광공사 대한민국 구석구석 (국내 관광 플랫폼 표준)**: TourAPI 공공데이터 기반 지역 축제·체험·숙소·음식점 지도 탐색 + 외부 길찾기·예약·전화 연결 + 특산물 연계 추천.

## 3. Color Hunt 검증 60-30-10 컬러 팔레트
- **60% Dominant Base**: `#FFFFFF` (맑은 순백)
- **30% Structural Surface**: `#F2F7F4` (프레시 오차드 민트-화이트), 보더 `#DCE8E0`, 잉크 `#132A1E` / `#4A6355`
- **10% Accent**: 하베스트 오렌지 `#EA580C` (구매/수확 리워드 CTA) + 보태니컬 리프 `#15803D` (산지 인증·성장 게이지)

## 4. 눈누 타이포그래피 조합
- **디스플레이**: **Paperlogy** (`https://cdn.jsdelivr.net/gh/projectnoonnu/2408-3@1.0/Paperlogy-7Bold.woff2` / `5Medium`)
- **본문**: **SUIT Variable** (`https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/variable/woff2/SUIT-Variable.css`)

## 5. 핵심 UI/UX 아키텍처 (Architecture #5 밝은 로컬 마켓 × Canvas 미니게임 딥링크)
- **실제 플레이 가능한 HTML5 Canvas 성장형 특산물 미니게임** (물주기/수확 미션 완료 → 즉시 해당 지역 특산물 입점몰 상세 & 지역 축제 지도 카드로 딥링크 이동!)
- **지역 특산물 입점몰 (장바구니·주문·판매자 휴대폰 1분 상품 등록 시뮬레이터)** + **한국관광공사 TourAPI 연동 지역 관광·체험 지도 & 상품 연계** + **공통 관리자(입점승인·매출 엑셀) & PWA vs 하이브리드 앱 비교**.
- 데스크톱 `pin: true` ScrollTrigger 3단계(웹게임 수확 → 입점몰 주문/판매자 등록 → 지역 관광 지도 연계), `imagegen` 실사 3장 WebP 내장, 대형 SVG 0건, 1440/1280/390px overflow `0px`.

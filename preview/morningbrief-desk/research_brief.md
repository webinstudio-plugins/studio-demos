# Pre-Design Research Brief — Wishket #160178 (언론사별 조간신문 스크랩 자동화 프로그램 개발)

- **작성일**: 2026-12-16 18:52 KST
- **대상 공고**: 위시켓 `#160178` (`1,500만 원 내외`, `30~45일`, 금융사 사내 Windows PC 독립 구축형, 100% 온라인 미팅)
- **가상 브랜드 슬러그**: `morningbrief-desk` (**모닝브리프 데스크 / MorningBrief Desk**, 100% 가상 브랜드 · `--anonymous` 연락처 0건)

## 1. 해외 어워드 레퍼런스 (Awwwards / Godly)
1. **Bloomberg Terminal Light / Financial Times Editorial Desk (Awwwards / SiteInspire)**: 스위스 금융·뉴스룸 그리드, 고밀도 스캔 가독성, 실시간 분류 태그·저작권 상태 표시·1클릭 리포트 조판.
2. **Linear / Raycast Desktop Utility Showcase (Godly)**: Windows 네이티브 구축형 앱 창을 웹 첫 화면에 그대로 띄워 즉시 조작·체험하게 만드는 프로덕트 퍼스트 UX.

## 2. 국내 레퍼런스 (GDWEB / 국내 금융·미디어 사내 시스템)
1. **GDWEB 금융·리서치 데스크 레퍼런스**: 자산관리·시황·IB·경제일반 카테고리별 브리핑을 개장 전 30분 내 완성하는 직관적 편집 워크벤치.
2. **국내 증권사 전자스크랩·PDF 조판 업무 표준**: 언론사별 유료 라이선스 API/구독 지면 준법 수집, 유사 기사 중복 제거, 담당자 순서 편집, 기존 양식 그대로의 PDF 자동 출력(`@media print`).

## 3. Color Hunt 검증 60-30-10 컬러 팔레트
- **60% Dominant Base**: `#FAFAFA` (크리스프 뉴스프린트 화이트)
- **30% Structural Surface**: `#EDF1F5` / `#FFFFFF` 윈도우 패널, 보더 `#D4DCE6`, 잉크 `#0F172A` / `#475569`
- **10% Accent**: 파이낸셜 네이비 `#0F2942` (마스트헤드·핵심 액션) + 시그널 크림슨 `#B91C1C` (긴급·중요도 상·오류 알림)

## 4. 눈누 타이포그래피 조합
- **한글**: **IBM Plex Sans KR** (Google Fonts / 눈누 상업용 무료)
- **영문 헤드**: **Newsreader** (금융 조간지 마스트헤드 감성)
- **스케줄러·라이선스 ID 전용 모노**: **IBM Plex Mono**

## 5. 핵심 UI/UX 아키텍처 (Architecture #9 스위스 금융 뉴스룸 × Windows 데스크톱 워크벤치)
- **Windows 사내 PC 독립 실행 앱 워크벤치**: 좌측 언론사별 라이선스/API 수집 상태(저작권·약관 준수 배지) · 중앙 자동 선별/중복 제거/카테고리(자산관리·시황·IB·경제일반) 드래그/순서 편집·키워드 가중치 규칙 관리 · 우측 **기존 스크랩 양식 그대로의 실시간 PDF 조판 미리보기 & 인쇄(`window.print()`)**.
- **06:30 지정시각 자동 실행 스케줄러 + 오류 알림 로그 + 월 추가 운영비 0원 로컬 구축형 아키텍처** 시각화.
- 데스크톱 `pin: true` ScrollTrigger 3단계(준법 수집 → 키워드·중복제거 분류 → 기존 양식 PDF 자동 생성), `imagegen` 실사 3장 WebP 내장, 대형 SVG 0건, 1440/1280/390px overflow `0px`.

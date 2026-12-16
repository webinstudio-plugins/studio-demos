# Pre-Design Research Brief — Freemoa #48642 (의료영상 기업 BI & 국영문 홈페이지)

- **작성일**: 2026-12-16 17:33 KST
- **대상 공고**: 프리모아 `#48642` — `의료영상 기업 BI/국영문 홈페이지 제작` (`400 ~ 450만 원`, `40일`, 도급 외주, 지원자 13명)
- **비공개 시안 슬러그**: `freemoa-48642-medimaging` (`noindex, nofollow`, `--anonymous` 연락처·스튜디오명 0건)
- **공개 쇼케이스 익명 치환 슬러그**: `vexelmed-imaging` (100% 가상 브랜드 `VEXELMED / 벡셀메드`, 미계약 고객사 실명 0건)

---

## 1. 해외 어워드 레퍼런스 (Awwwards / Godly)

1. **IntegratedBio (Awwwards Site of the Day — Jan 10, 2026)**
   - 딥테크 바이오·광유전학·AI 정밀 분석 기업 웹사이트. 딥 다크 캔버스 위에서 정밀한 GSAP 타임라인·마이크로 인터랙션·계측 그리드로 기술적 권위를 전달.
   - **차용 포인트**: 딥 옵시디언 배경 위 hair-line 계측 눈금선, 스크롤 연동 정량 데이터 프로그레스, 절제된 10% 이하 발광 시안 시그널.
2. **Bright Biotech (Awwwards Site of the Day — Jul 18, 2025)**
   - 복잡한 생명과학/영상 기술을 스크롤 기반 내러티브(Scrollytelling)로 압축해 비전공 투자자·심사위원과 의료 전문가 모두에게 직관적으로 전달.
   - **차용 포인트**: 데스크톱 `ScrollTrigger pin: true` 6대 의료영상 모달리티 시퀀스 스테이지.
3. **Google Cloud Healthcare Demos by Jam3 (Awwwards SOTD)**
   - 의료영상 판독실(DICOM Darkroom) 감성의 다크 모드 인터페이스, 고대비 판독 가독성과 정밀 지표 표시 체계.

## 2. 국내 어워드 레퍼런스 (GDWEB / 국내 바이오·의료 다크 UI)

1. **MD헬스케어 (GDWEB 국내 바이오·헬스케어 다크 레퍼런스)**
   - 어두운 배경 위에 절제된 고대비 포인트를 배치해 바이오 연구·임상 기업의 신뢰감과 무게감을 극대화한 구조.
2. **헬스프로랩 (GDWEB Silver Prize)**
   - 다크 슬레이트 톤 바탕 + 클리니컬 시그널 포인트 + 데이터 중심 R&D 정보 계층 구조.
3. **글래스돔 (국내 딥테크·바이오 다크 UI 레퍼런스)**
   - 어두운 배경에서 실시간 계측 시각화·Canvas 텔레메트리가 선명하게 부각되는 정밀 B2B 엔터프라이즈 톤.

## 3. Color Hunt 검증 60-30-10 다크 의료영상 컬러 시스템

Color Hunt **Deep Medical Tech & Analytics Palette** (`#0B132B`, `#1C2541`, `#3A506B`, `#5BC0BE`) 및 **Health-Tech Gradient Suite** (`#06202B`, `#077A7D`, `#7AE2CF`) 기반 60-30-10 비율 고정:

- **60% Dominant Base (DICOM Darkroom Obsidian)**: `#060B14` (보조 다크 `#0B132B`)
- **30% Structural Surface (Carbon Slate & Glass Cards)**: `#0F1828`, `#1C2541`, 보더 `#263652` / `#3A506B`
- **10% Clinical Signal Accent (Spectral Cyan & Ice Mint)**: `#5BC0BE` (주 액센트), `#7AE2CF` (고정밀 하이라이트), 본문 고대비 화이트 `#F1F5F9` / 보조 슬레이트 `#94A3B8`
- **금지 팔레트 배제**: `#f7f4ee`, `#faf8f4`, `#3f5e56`, `#a8643e` 등 아이보리·딥그린·테라코타 전면 배제.

## 4. 눈누(Noonnu) + 영문 타이포그래피 조합

- **한글 본문·헤드라인**: **SUIT Variable** (`https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/variable/woff2/SUIT-Variable.css`, 눈누 상업용 무료 — 직선적 정밀함과 기하학적 테크 감성)
- **영문 디스플레이·BI 워드마크**: **Space Grotesk** (Google Fonts, 기하학 정밀 테크 세리프리스)
- **임상 수치·DOI·좌표 모노스페이스**: **IBM Plex Mono** (숫자 등폭 정렬 `tabular-nums`, 정량 영상 지표 가독성)

## 5. UX/UI 아키텍처 & 비겹침 설계 (최근 5개 시안과 100% 구조 차별화)

- **레이아웃 유형**: 다크 옵시디언 풀블리드 진단 히어로 + **Interactive BI Identity Lab (HTML5 Canvas 3안 로고·가로/세로·다크/라이트·세이프존 실시간 검증기)** + **데스크톱 `pin: true` 6대 정량 의료영상 제품 스위트(초음파 시뮬레이터·한우 등급 예측·SpineRot·BIDQM·YSM-IVIM Perfusion·CT 간 지방 정량)** + **국/영문 실시간 전환(KR/EN)** + **연구성과(논문·특허·대표 약력·연혁) 필터 아카이브** + **관리자 CMS 라이브 텍스트/공지 수정 체험 패널** + **App Store 심사용 고정 앱 지원 엔드포인트(`#app-support`)** + **문의 폼 & 개인정보처리방침 모달**.
- **하드 QA 준수**: `imagegen` 실사 6장(고유 MD5 6개) WebP 내장, 대형 벡터 일러스트 SVG(`>=48px`) 0건(모든 로고 시안 뷰어·DICOM 계측 시각화는 고해상도 `<canvas>`로 렌더링), GSAP 3.12.5 + ScrollTrigger `>= 10`개 + `immediateRender: false` + `prefers-reduced-motion`, 1440/1280/390px `overflow-x: 0px`, 금지 텍스트 패턴(`01 /`, `01—03`, `Fig. 01`, 국기 이모지, `alert()`) 0건.

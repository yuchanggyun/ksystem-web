# KSYSTEM Web

KSYSTEM 생산관리시스템의 웹 버전입니다.

## 기술 스택

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: TailwindCSS
- **UI**: Lucide React Icons
- **Grid**: AG Grid (향후 추가 예정)

## 주요 기능

### POP 공정실적등록

- **5개 그리드 레이아웃**
  1. 작업구역 조회
  2. 생산계획 데이터 (기종/호기/공정진행상태)
  3. 하부 공정 작업 데이터
  4. 작업자 선택
  5. 작업진행중인 정보

- **조회조건**
  - 생산사업장
  - 기종
  - 워크센터
  - 공정
  - 생산계획시작일 (From-To)

- **작업 관리**
  - 시작
  - 종료
  - 공정이상/해제

## 프로젝트 구조

```
ksystem-web/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── WorkAreaManagement.tsx    # 메인 컴포넌트
│   ├── SearchPanel.tsx            # 조회조건 패널
│   ├── WorkAreaGrid.tsx           # 작업구역 그리드
│   ├── ProductionPlanGrid.tsx     # 생산계획 그리드
│   ├── ProcessWorkGrid.tsx        # 하부공정 그리드
│   ├── WorkerGrid.tsx             # 작업자 그리드
│   └── WorkProgressGrid.tsx       # 작업진행 그리드
├── lib/                           # 유틸리티 함수
├── public/                        # 정적 파일
└── package.json

```

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 3. 빌드

```bash
npm run build
```

### 4. 프로덕션 실행

```bash
npm start
```

## Git 설정

### 초기 커밋

```bash
git init
git add .
git commit -m "Initial commit: KSYSTEM web project setup"
```

### GitHub 연동

1. GitHub에서 새 리포지토리 생성
2. 로컬과 연결:

```bash
git remote add origin https://github.com/your-username/ksystem-web.git
git branch -M main
git push -u origin main
```

## 다음 단계

- [ ] 실제 DB 연동 (KSYSTEM DB)
- [ ] API 엔드포인트 구현
- [ ] 상태관리 (Zustand/Redux)
- [ ] 실시간 데이터 업데이트
- [ ] 사용자 인증/권한
- [ ] 그리드 고급 기능 (정렬, 필터링, 페이징)
- [ ] 반응형 디자인 개선

## 환경 변수

`.env.local` 파일을 생성하여 환경 변수를 설정하세요:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
DATABASE_URL=your_database_connection_string
```

## 라이선스

Internal Use Only

LLM Multi-Agent 기반 코딩테스트 문제 생성·검증·채점 Web SaaS의 웹사이트 UI/UX를 설계해줘.

서비스명은 임시로 **CodeForge AI**로 설정한다.

이 서비스는 사용자가 알고리즘 문제를 풀 수 있는 코딩테스트 플랫폼이며, 관리자 또는 시스템은 LangGraph 기반 Multi-Agent Pipeline을 통해 문제를 자동 생성하고, 생성된 문제의 무결성 검증, 테스트 케이스 생성, 난이도 평가를 수행한 뒤 최종 문제 DB에 저장한다.

전체 디자인은 개발자 친화적인 SaaS 플랫폼 느낌으로 만들어줘.  
색상은 다크 네이비, 보라색, 민트색, 연한 회색을 중심으로 사용하고, AI Agent와 코딩테스트 플랫폼의 느낌이 나도록 모던하고 깔끔하게 구성해줘.

---

# 1. 전체 IA / 페이지 구조

다음 페이지들을 포함해서 웹앱 UI를 설계해줘.

1. Landing Page
2. Login Page
3. Sign Up Page
4. Dashboard Page
5. Problem List Page
6. Problem Detail + Code Editor Page
7. Submission Result Page
8. My Submissions Page
9. Board List Page
10. Board Detail Page
11. Admin Problem Generation Page
12. Agent Pipeline Monitoring Page
13. Problem Review / Validation Result Page

---

# 2. 공통 레이아웃

웹앱은 기본적으로 좌측 사이드바와 상단 헤더를 가진 SaaS dashboard 구조로 설계해줘.

## Sidebar 메뉴

- Dashboard
- Problems
- Submissions
- Board
- Ranking
- AI Problem Generator
- Agent Monitor
- Settings

## Header 영역

- 현재 페이지 제목
- 검색창
- 알림 아이콘
- 사용자 프로필 dropdown
- 다크모드 토글

전체적으로 반응형 디자인을 고려해서 desktop 기준 1440px wide layout으로 먼저 설계해줘.

---

# 3. Landing Page

Landing Page는 서비스 소개용 페이지로 구성해줘.

## Hero Section

메인 문구:
“Generate. Validate. Solve. Code problems powered by AI Agents.”

서브 문구:
“LLM Multi-Agent Pipeline을 통해 코딩테스트 문제 생성, 무결성 검증, 테스트 케이스 생성, 난이도 평가, 온라인 채점까지 자동화하는 AI Coding Test SaaS.”

CTA 버튼:
- Start Solving
- View AI Pipeline

Hero 영역에는 오른쪽에 시스템 아키텍처를 시각화한 카드형 그래픽을 넣어줘.

그래픽에는 다음 흐름이 보이게 해줘.

Spring Boot  
→ FastAPI  
→ LangGraph Multi-Agent Pipeline  
→ Integrity Validation  
→ Difficulty Assessment  
→ Final Problem DB  
→ Online Judge

---

# 4. Dashboard Page

Dashboard는 사용자의 학습 현황과 플랫폼 상태를 보여주는 화면으로 만들어줘.

## 주요 카드

- Solved Problems
- Total Submissions
- Acceptance Rate
- Current Rank
- AI Generated Problems
- Pending Validation Problems

## 차트 영역

- 최근 7일 제출 수 line chart
- 난이도별 풀이 현황 donut chart
- 알고리즘 유형별 풀이 현황 bar chart

## 하단 영역

- Recommended Problems
- Recent Submissions
- Recent Board Posts

각 카드와 차트는 둥근 모서리, 약한 그림자, 깔끔한 spacing을 적용해줘.

---

# 5. Problem List Page

문제 목록 페이지를 설계해줘.

## 상단 영역

- 페이지 제목: Problems
- 검색창
- 난이도 필터: Easy, Medium, Hard
- 알고리즘 유형 필터: Implementation, Sorting, BFS, DFS, DP, Graph, Dijkstra, MST
- 상태 필터: Unsolved, Solved, Attempted

## 문제 테이블 컬럼

- Status
- Problem ID
- Title
- Algorithm Type
- Difficulty
- Acceptance Rate
- Solved Count

난이도는 badge 형태로 표시해줘.

- Easy: green badge
- Medium: yellow badge
- Hard: red badge

문제 제목을 클릭하면 Problem Detail Page로 이동하는 느낌으로 설계해줘.

---

# 6. Problem Detail + Code Editor Page

이 페이지가 서비스의 핵심 화면이다.

화면을 좌우 split layout으로 구성해줘.

## 왼쪽 영역: 문제 설명

포함 항목:

- 문제 제목
- 난이도 badge
- 알고리즘 유형 tag
- 시간 제한
- 메모리 제한
- 문제 본문
- 입력 설명
- 출력 설명
- 예시 입력
- 예시 출력
- 예시 설명
- 제한 조건

예시 입출력은 code block 스타일로 보여줘.

## 오른쪽 영역: Online Code Editor

포함 항목:

- 언어 선택 dropdown: Java, Python, JavaScript
- 코드 에디터 영역
- Run 버튼
- Submit 버튼
- Reset 버튼
- Console Output 영역

코드 에디터는 VS Code 느낌의 dark editor로 만들어줘.

## 하단 또는 오른쪽 아래

- 제출 결과 toast 또는 result panel
- Accepted, Wrong Answer, Runtime Error, Time Limit Exceeded 상태를 표시할 수 있게 설계해줘.

---

# 7. Submission Result Page

사용자가 코드를 제출한 뒤 결과를 확인하는 페이지를 설계해줘.

## 상단 결과 카드

상태에 따라 큰 badge를 보여줘.

예시:
- Accepted
- Wrong Answer
- Compile Error
- Runtime Error
- Time Limit Exceeded

## 결과 상세

- Problem Title
- Language
- Execution Time
- Memory Usage
- Passed Test Cases
- Total Test Cases
- Submitted At

## 테스트 케이스 결과 테이블

컬럼:
- Test Case
- Status
- Runtime
- Memory
- Message

Accepted 상태는 강조하고, 실패한 테스트 케이스는 빨간색 계열로 표시해줘.

---

# 8. My Submissions Page

사용자의 제출 이력 페이지를 설계해줘.

## 테이블 컬럼

- Submission ID
- Problem Title
- Language
- Result
- Runtime
- Memory
- Submitted At

필터:
- Result
- Language
- Date Range
- Problem Type

---

# 9. Board List Page

문제 풀이 질문과 토론을 위한 게시판 화면을 설계해줘.

## 상단 영역

- Board 제목
- 검색창
- Write Post 버튼
- 카테고리 필터: General, Question, Solution, Discussion

## 게시글 테이블 컬럼

- Category
- Title
- Related Problem
- Author
- Comments
- Views
- Created At

---

# 10. Board Detail Page

게시글 상세 페이지를 설계해줘.

## 포함 항목

- 게시글 제목
- 작성자 정보
- 작성일
- 관련 문제 링크
- 본문
- 코드 블록
- 댓글 목록
- 댓글 작성 영역

코드 블록은 syntax highlighting 느낌으로 보여줘.

---

# 11. Admin Problem Generation Page

관리자가 AI Agent를 통해 문제 생성을 요청하는 화면을 설계해줘.

## 입력 Form

- Algorithm Type dropdown
  - Implementation
  - Sorting
  - BFS
  - DFS
  - DP
  - Graph
  - Dijkstra
  - MST

- Target Difficulty dropdown
  - Easy
  - Medium
  - Hard

- Problem Style dropdown
  - Story-based
  - Mathematical
  - Data Structure-focused
  - Real-world Scenario

- Number of Test Cases
- Time Limit
- Memory Limit
- Additional Prompt textarea

## 버튼

- Generate Problem
- Save as Draft
- Reset

## 오른쪽 Preview Panel

생성될 문제의 예상 JSON schema preview를 보여줘.

예시 구조:

{
  "title": "",
  "algorithm_type": "",
  "difficulty": "",
  "description": "",
  "input_format": "",
  "output_format": "",
  "constraints": [],
  "sample_test_cases": [],
  "hidden_test_cases": [],
  "reference_solution": ""
}

---

# 12. Agent Pipeline Monitoring Page

LangGraph Multi-Agent Pipeline의 실행 상태를 모니터링하는 화면을 설계해줘.

## 상단 요약 카드

- Running Pipelines
- Pending Problems
- Completed Validations
- Failed Runs
- Average Validation Time

## Pipeline 시각화

다음 단계를 flow diagram 형태로 보여줘.

1. Problem Generator Agent
2. Statement Validator Agent
3. Constraint Validator Agent
4. Solution Validator Agent
5. Test Case Generator Agent
6. Difficulty Classifier Agent
7. Final Reviewer Agent

각 단계는 node card로 표현하고, 상태별 색상을 적용해줘.

상태:
- Pending
- Running
- Passed
- Failed
- Needs Revision

## 실행 로그 테이블

컬럼:
- Run ID
- Problem Title
- Current Step
- Status
- Started At
- Finished At
- Duration

---

# 13. Problem Review / Validation Result Page

AI가 생성하고 검증한 문제를 관리자가 최종 검토하는 화면을 설계해줘.

## 좌측 영역

문제 본문 preview

- 제목
- 난이도
- 알고리즘 유형
- 문제 설명
- 입력 설명
- 출력 설명
- 예시 입출력
- 제한 조건

## 우측 영역

Validation Result Panel

- Integrity Score
- Difficulty Score
- Test Case Coverage
- Detected Issues
- Agent Feedback
- Final Recommendation

## 하단 버튼

- Approve and Publish
- Request Revision
- Reject Problem

Agent feedback은 카드 형태로 보여줘.

예시:
- Statement Validator: Passed
- Constraint Validator: Needs Revision
- Test Case Validator: Passed
- Difficulty Classifier: Medium

---

# 14. UI 스타일 가이드

## 전체 스타일

- Modern SaaS dashboard
- Developer tool 느낌
- Clean, technical, trustworthy
- Rounded cards
- Subtle shadows
- Grid-based layout
- High readability
- Dark editor area
- Light dashboard background

## 색상

- Primary: Deep Navy
- Secondary: Purple
- Accent: Mint / Cyan
- Background: Very light gray
- Success: Green
- Warning: Yellow / Orange
- Error: Red
- Code Editor: Dark charcoal

## Typography

- Headings: bold, modern sans-serif
- Body: readable sans-serif
- Code: monospace font

## Component 스타일

- Buttons: rounded, filled primary button + outline secondary button
- Badges: difficulty/status badges
- Cards: white background, rounded corners, subtle shadow
- Tables: clean row spacing, hover effect
- Forms: clear labels, helper text, validation messages
- Code blocks: dark background with monospace text

---

# 15. Sample Data

디자인에 실제처럼 보이는 sample data를 넣어줘.

## 문제 예시

1. DFS/BFS #11 - Island Path Finder
2. MST #12 - Minimum Cable Network
3. Dijkstra #13 - Fastest Delivery Route
4. DP #14 - Coin Strategy
5. Sorting #15 - Log Reordering

## 제출 결과 예시

- Accepted
- Wrong Answer
- Runtime Error
- Time Limit Exceeded

## Agent 실행 예시

- Run ID: AGT-2026-001
- Problem: Island Path Finder
- Current Step: Test Case Validator
- Status: Running
- Duration: 01:24

---

# 16. 최종 산출물 요구

위 요구사항을 바탕으로 실제 개발자가 참고할 수 있는 수준의 Figma web app prototype을 만들어줘.

반드시 포함해야 하는 것:

- Landing Page
- Dashboard
- Problem List
- Problem Detail with Code Editor
- Submission Result
- Board
- Admin Problem Generator
- Agent Pipeline Monitor
- Problem Review Page

각 화면은 실제 SaaS 제품처럼 완성도 있게 보이도록 구성하고, 모든 주요 버튼, 카드, 테이블, 필터, badge, form component를 포함해줘.
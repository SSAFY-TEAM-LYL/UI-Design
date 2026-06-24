export const dashboardActivity = [
  { day: 'MON', solved: 4 },
  { day: 'TUE', solved: 3 },
  { day: 'WED', solved: 6 },
  { day: 'THU', solved: 2 },
  { day: 'FRI', solved: 5 },
  { day: 'SAT', solved: 1 },
  { day: 'SUN', solved: 3 },
]

export const recentSubmissions = [
  { title: 'Island Path Finder', result: 'AC', time: '2분 전', xp: 35 },
  { title: 'Coin Strategy', result: 'WA', time: '28분 전', xp: 0 },
  { title: 'Log Reordering', result: 'AC', time: '1시간 전', xp: 25 },
]

export const csTracks = [
  {
    id: 'os',
    title: '운영체제',
    description: '프로세스, 스레드, 스케줄링, 메모리 관리 개념 퀘스트',
    progress: 62,
    solved: 18,
    total: 29,
    reward: 'Debugger Badge',
    color: '#7c3aed',
    quests: ['Round Robin Simulator', 'Page Fault Counter', 'Deadlock Detector'],
  },
  {
    id: 'network',
    title: '네트워크',
    description: 'TCP/IP, 라우팅, HTTP, DNS 흐름을 문제로 학습',
    progress: 48,
    solved: 12,
    total: 25,
    reward: 'Packet Cape',
    color: '#2563eb',
    quests: ['Subnet Splitter', 'HTTP Cache Judge', 'DNS Trace'],
  },
  {
    id: 'db',
    title: '데이터베이스',
    description: '정규화, 트랜잭션, 인덱스, SQL 실행 계획',
    progress: 36,
    solved: 9,
    total: 25,
    reward: 'Index Ring',
    color: '#16a34a',
    quests: ['Index Match', 'Transaction Order', 'Join Planner'],
  },
  {
    id: 'security',
    title: '보안',
    description: '입력 검증, 권한, 암호화, 웹 취약점 방어',
    progress: 24,
    solved: 6,
    total: 25,
    reward: 'Shield Shell',
    color: '#dc2626',
    quests: ['XSS Escape', 'Token Rotation', 'Permission Matrix'],
  },
]

export const courses = [
  {
    id: 'algorithm-basic',
    title: '알고리즘 입문 루트',
    tag: 'BEGINNER',
    progress: 74,
    minutes: 185,
    lessons: [
      { title: '배열과 해시맵', status: 'completed', type: '개념', duration: 12 },
      { title: '스택과 큐', status: 'completed', type: '문제', duration: 18 },
      { title: '정렬 전략', status: 'in-progress', type: '실습', duration: 22 },
      { title: '탐색 종합 퀴즈', status: 'locked', type: '퀴즈', duration: 15 },
    ],
  },
  {
    id: 'cs-interview',
    title: 'CS 면접 대비',
    tag: 'CS',
    progress: 42,
    minutes: 260,
    lessons: [
      { title: '프로세스와 스레드', status: 'completed', type: '개념', duration: 16 },
      { title: 'HTTP와 REST', status: 'in-progress', type: '문제', duration: 20 },
      { title: '트랜잭션 격리 수준', status: 'locked', type: '개념', duration: 18 },
      { title: '보안 체크리스트', status: 'locked', type: '퀴즈', duration: 12 },
    ],
  },
  {
    id: 'ai-problem-master',
    title: 'AI 생성 문제 검수',
    tag: 'AI',
    progress: 28,
    minutes: 140,
    lessons: [
      { title: '문제 statement 검수', status: 'completed', type: '체크', duration: 10 },
      { title: '테스트케이스 커버리지', status: 'in-progress', type: '실습', duration: 24 },
      { title: '난이도 분류 기준', status: 'locked', type: '개념', duration: 14 },
    ],
  },
]

export const leaderboardGroups = {
  global: [
    { rank: 1, name: '이승재', grade: '챌린저', level: 35, xp: 72400, streak: 98, solved: 512, change: 0 },
    { rank: 2, name: '정혜인', grade: '그랜드마스터', level: 30, xp: 58300, streak: 74, solved: 421, change: 3 },
    { rank: 3, name: '김정윤', grade: '마스터', level: 27, xp: 47600, streak: 55, solved: 358, change: -1 },
    { rank: 4, name: '김영현', grade: '다이아', level: 24, xp: 36800, streak: 40, solved: 290, change: 2 },
    { rank: 5, name: '박화랑', grade: '플래티넘', level: 21, xp: 28400, streak: 30, solved: 228, change: -3 },
    { rank: 23, name: '유개발', grade: '실버', level: 12, xp: 8420, streak: 12, solved: 86, change: 2, isMe: true },
  ],
  grade: [
    { rank: 1, name: '이진욱', grade: '실버', level: 14, xp: 13200, streak: 18, solved: 108, change: 0 },
    { rank: 2, name: '김현수', grade: '실버', level: 13, xp: 11800, streak: 15, solved: 97, change: 1 },
    { rank: 3, name: '최주연', grade: '실버', level: 13, xp: 10900, streak: 9, solved: 91, change: 0 },
    { rank: 5, name: '유개발', grade: '실버', level: 12, xp: 8420, streak: 12, solved: 86, change: 2, isMe: true },
  ],
  friends: [
    { rank: 1, name: '김형수', grade: '플래티넘', level: 19, xp: 26100, streak: 21, solved: 189, change: 0 },
    { rank: 2, name: '홍성경', grade: '골드', level: 16, xp: 18700, streak: 15, solved: 142, change: 1 },
    { rank: 3, name: '이승재', grade: '골드', level: 14, xp: 13500, streak: 10, solved: 112, change: -1 },
    { rank: 4, name: '유개발', grade: '실버', level: 12, xp: 8420, streak: 12, solved: 86, change: 1, isMe: true },
  ],
}

export const badges = [
  { id: 'first-blood', name: '첫 풀이', category: '풀이', rarity: 'common', earned: true, progress: 100, desc: '처음으로 문제를 풀었어요.' },
  { id: 'speed-runner', name: '스피드 런', category: '풀이', rarity: 'rare', earned: true, progress: 100, desc: '하루에 5문제 이상 풀었어요.' },
  { id: 'centurion', name: '센추리온', category: '풀이', rarity: 'epic', earned: false, progress: 86, desc: '문제 100개 돌파까지 14개 남았어요.' },
  { id: 'streak-30', name: '한 달 불꽃', category: '연속학습', rarity: 'epic', earned: true, progress: 100, desc: '30일 연속 학습 달성.' },
  { id: 'streak-100', name: '불굴의 의지', category: '연속학습', rarity: 'legendary', earned: false, progress: 12, desc: '100일 연속 학습 도전 중.' },
  { id: 'dp-master', name: 'DP 마스터', category: '알고리즘', rarity: 'rare', earned: true, progress: 100, desc: 'DP 문제를 10개 이상 풀었어요.' },
  { id: 'graph-king', name: '그래프 정복자', category: '알고리즘', rarity: 'epic', earned: false, progress: 40, desc: 'Graph 문제 20개 중 8개 완료.' },
  { id: 'ai-explorer', name: 'AI 탐험가', category: 'AI', rarity: 'common', earned: true, progress: 100, desc: 'AI 생성 문제를 처음 풀었어요.' },
  { id: 'top-100', name: 'Top 100', category: '랭킹', rarity: 'rare', earned: true, progress: 100, desc: '전체 랭킹 100위권 진입.' },
  { id: 'mentor', name: '멘토', category: '소셜', rarity: 'rare', earned: false, progress: 40, desc: '도움 댓글 10회까지 진행 중.' },
  { id: 'event-winner', name: '이벤트 우승자', category: '특별', rarity: 'legendary', earned: false, progress: 0, desc: '특별 이벤트 우승 시 획득.' },
  { id: 'season-warrior', name: '시즌 전사', category: '시즌', rarity: 'epic', earned: false, progress: 64, desc: '시즌 XP 500까지 320XP 달성.' },
]

export const characterProfile = {
  name: '유개발',
  title: '알고리즘 학도',
  language: 'Python',
  level: 12,
  xp: 8420,
  nextXp: 10000,
  avatar: 'character-base.png',
}

export const characterStats = [
  { key: 'str', label: 'STR 문제풀이력', value: 72, color: '#ef4444' },
  { key: 'int', label: 'INT 알고리즘지식', value: 88, color: '#7c3aed' },
  { key: 'agi', label: 'AGI 풀이속도', value: 65, color: '#22c55e' },
  { key: 'def', label: 'DEF 예외처리', value: 58, color: '#3b82f6' },
  { key: 'lck', label: 'LCK 정답률', value: 81, color: '#f59e0b' },
  { key: 'exp', label: 'EXP 경험치효율', value: 76, color: '#06b6d4' },
]

export const equipment = [
  { id: 'editor', slot: 'EDITOR', name: 'VS Code Pro', rarity: 'epic', bonus: '+12 AGI, 자동완성 속도 +20%' },
  { id: 'library', slot: 'LIBRARY', name: 'itertools 마법서', rarity: 'rare', bonus: '+8 INT, 반복 알고리즘 특화' },
  { id: 'debugger', slot: 'DEBUGGER', name: 'pdb 정밀 디버거', rarity: 'rare', bonus: '+10 DEF, 런타임 오류 감소' },
  { id: 'env', slot: 'ENV', name: '전설의 .venv', rarity: 'legendary', bonus: '+20 LCK, 패키지 충돌 방지' },
  { id: 'keyboard', slot: 'SHORTCUT', name: '기계식 키보드', rarity: 'common', bonus: '+10 AGI, 타이핑 속도 +15%' },
]

export const skills = [
  { id: 'comprehension', name: '리스트 컴프리헨션', desc: '배열 문제 풀이 시 코드 길이 -30%', unlocked: true, active: true },
  { id: 'lambda', name: '람다 마스터', desc: '정렬/필터 문제 XP +20%', unlocked: true, active: true },
  { id: 'collections', name: 'collections 활용', desc: '해시 문제 풀이 시 보너스 XP', unlocked: true, active: false },
  { id: 'recursion', name: '재귀 달인', desc: 'DFS 문제 풀이 시 XP +35%', unlocked: false, active: false },
]

export const activityWeeks = [
  { label: '4주 전', days: [2, 0, 4, 3, 1, 5, 2] },
  { label: '3주 전', days: [0, 3, 2, 4, 0, 3, 1] },
  { label: '2주 전', days: [3, 5, 4, 2, 3, 5, 4] },
  { label: '이번주', days: [4, 3, 5, 2, 4, 0, 0] },
]

export const agentSteps = [
  { name: 'Problem Generator', label: 'ProbGen', status: 'passed' },
  { name: 'Statement Validator', label: 'StmtVal', status: 'passed' },
  { name: 'Constraint Validator', label: 'ConstVal', status: 'needs_revision' },
  { name: 'Solution Validator', label: 'SolVal', status: 'running' },
  { name: 'Test Case Generator', label: 'TestGen', status: 'pending' },
  { name: 'Difficulty Classifier', label: 'DiffCls', status: 'pending' },
  { name: 'Final Reviewer', label: 'FinRev', status: 'pending' },
]

export const agentRuns = [
  { id: 'AGT-2026-001', title: 'Island Path Finder', step: 'Solution Validator', status: 'running', duration: '01:24' },
  { id: 'AGT-2026-002', title: 'Coin Strategy', step: 'Final Reviewer', status: 'passed', duration: '02:42' },
  { id: 'AGT-2026-003', title: 'Log Reordering', step: 'Constraint Validator', status: 'needs_revision', duration: '01:45' },
  { id: 'AGT-2026-004', title: 'Grid Water Volume', step: 'Final Reviewer', status: 'passed', duration: '03:48' },
  { id: 'AGT-2026-005', title: 'Shortest Path DAG', step: 'Solution Validator', status: 'failed', duration: '01:39' },
]

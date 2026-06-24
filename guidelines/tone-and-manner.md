# AlgoQuest Tone & Manner

## Direction

AlgoQuest는 `retro game HUD`와 `pixel quest board`가 섞인 학습 서비스다. 화면은 게임처럼 명확해야 하지만, 매일 반복해서 보는 대시보드이므로 큰 면적은 차분한 라벤더/화이트 표면을 유지한다.

## Visual Rules

- Base surface: `--background`, `--surface-plain`, `--surface-panel`을 사용한다.
- Main brand: 큰 헤더, 활성 탭, 주요 CTA는 `--primary`, `--primary-dark`, `--primary-shadow`를 사용한다.
- Pixel frame: 보더는 보통 `3px solid var(--primary-line)`, 그림자는 `--pixel-shadow-muted` 또는 `--pixel-shadow-primary`를 사용한다.
- Status color: 성공/경고/오류/희귀도/언어색은 작은 칩, 아이콘, 숫자, 좌측 포인트 라인에만 쓴다.
- Avoid: 화면 전체를 파랑, 초록, 주황 등 단일 상태색이 지배하지 않게 한다.

## Screen Notes

- Login: 어두운 패널 + 밝은 로그인 카드. 초록은 `QUEST MODE`와 활성 상태 표시용으로 제한한다.
- Dashboard: 정보 카드는 공통 흰 표면을 쓰고, 의미색은 좌측 포인트와 숫자에만 사용한다.
- Problems: 레벨/유형/CS 색은 탐색 힌트로 쓰되, 패널과 표 배경은 공통 라벤더 표면을 유지한다.
- Ranking: 포디움과 표는 보라 보드 중심. 등급색은 뱃지/칩 안에서만 보이게 한다.
- Badges: 희귀도 색은 핵심이므로 유지하되, 카드 그림자는 공통 보라 계열로 고정한다.
- Character: 캐릭터 이미지는 중심 자산으로 유지한다. 언어색은 언어 배지/모달/보너스 제목에 집중하고, 시트 구조는 공통 픽셀 보드를 따른다.

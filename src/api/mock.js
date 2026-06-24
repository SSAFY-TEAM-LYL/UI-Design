export const currentMockUser = {
  id: 1,
  email: 'hero@algoquest.dev',
  nickname: '유개발',
  profileImageUrl: null,
  role: 'ADMIN',
}

let boardPosts = [
  {
    id: 104,
    category: 'NOTICE',
    categoryLabel: '공지',
    title: '6월 공개 문제 운영 기준 안내',
    author: '운영자',
    authorId: 99,
    date: '2026.06.16',
    comments: 2,
    views: 128,
    content:
      '이번 스프린트부터 공개 문제는 관리자 검수 후 노출됩니다.\n문제 공개 관리 화면에서 상태를 확인하고 필요한 문제만 공개해주세요.',
  },
  {
    id: 103,
    category: 'QUESTION',
    categoryLabel: '질문',
    title: '슬라이딩 윈도우 문제에서 포인터 갱신 기준이 헷갈립니다',
    author: '김코드',
    authorId: 7,
    date: '2026.06.15',
    comments: 3,
    views: 84,
    content:
      'Longest Substring 유형을 풀고 있는데 left 포인터를 언제 이동해야 하는지 헷갈립니다.\n중복 문자를 만났을 때 바로 다음 칸으로 옮기면 되는지, 마지막 위치를 기준으로 잡아야 하는지 궁금합니다.',
  },
  {
    id: 102,
    category: 'FREE',
    categoryLabel: '자유',
    title: '오늘 DP 코스 같이 달릴 사람 있나요?',
    author: '유개발',
    authorId: 1,
    date: '2026.06.14',
    comments: 1,
    views: 47,
    content:
      '저녁 8시에 Coin Change부터 같이 풀어보려고 합니다.\n풀이 아이디어를 커뮤니티에 남기면서 진행하면 좋을 것 같아요.',
  },
  {
    id: 101,
    category: 'FREE',
    categoryLabel: '자유',
    title: '문제 공개 관리가 생기면 학습 동선이 더 깔끔해질 듯',
    author: '박알고',
    authorId: 5,
    date: '2026.06.13',
    comments: 0,
    views: 39,
    content:
      '관리자가 공개한 문제만 문제풀이 탭에 보이면 난이도 조절이 쉬워질 것 같습니다.\n처음 들어온 사용자에게도 부담이 줄어들 것 같아요.',
  },
]

let commentsByPostId = {
  104: [
    {
      id: 5004,
      postId: 104,
      content: '문제 공개 기준 확인했습니다.',
      authorId: 1,
      author: '유개발',
      date: '2026.06.16',
    },
    {
      id: 5003,
      postId: 104,
      content: '관리자 화면에서 바로 확인할 수 있으면 좋겠네요.',
      authorId: 6,
      author: '최운영',
      date: '2026.06.16',
    },
  ],
  103: [
    {
      id: 5002,
      postId: 103,
      content: '마지막으로 본 위치를 저장해두고 max(left, lastIndex + 1)로 갱신해보세요.',
      authorId: 1,
      author: '유개발',
      date: '2026.06.15',
    },
    {
      id: 5001,
      postId: 103,
      content: '예제 문자열을 표로 그리면 훨씬 덜 헷갈립니다.',
      authorId: 8,
      author: '이자료',
      date: '2026.06.15',
    },
  ],
  102: [
    {
      id: 5000,
      postId: 102,
      content: '저도 참여할게요.',
      authorId: 5,
      author: '박알고',
      date: '2026.06.14',
    },
  ],
}

let problemBankProblems = [
  {
    id: 'pb-1001',
    title: 'Two Sum',
    timeLimitMs: 1000,
    createdAt: '2026-06-10T09:00:00',
    published: true,
  },
  {
    id: 'pb-1002',
    title: 'Valid Parentheses',
    timeLimitMs: 1000,
    createdAt: '2026-06-11T09:30:00',
    published: true,
  },
  {
    id: 'pb-1003',
    title: 'Sliding Window Max',
    timeLimitMs: 1500,
    createdAt: '2026-06-12T10:10:00',
    published: false,
  },
  {
    id: 'pb-1004',
    title: 'Coin Change',
    timeLimitMs: 2000,
    createdAt: '2026-06-13T13:20:00',
    published: false,
  },
  {
    id: 'pb-1005',
    title: 'Network Delay',
    timeLimitMs: 2500,
    createdAt: '2026-06-14T17:40:00',
    published: false,
  },
]

const problemDetails = {
  'pb-1001': {
    id: 'pb-1001',
    title: 'Two Sum',
    description:
      '정수 배열 nums와 정수 target이 주어질 때, 두 수의 합이 target이 되는 서로 다른 두 인덱스를 반환하세요.',
    inputFormat:
      '첫 줄에 nums 배열의 길이 n과 target이 주어집니다.\n둘째 줄에 n개의 정수가 공백으로 주어집니다.',
    outputFormat: '조건을 만족하는 두 인덱스를 오름차순으로 출력합니다.',
    constraints: [
      { name: 'n', minValue: 2, maxValue: 10000, description: 'nums 배열의 길이' },
      {
        name: 'nums[i]',
        minValue: -1000000000,
        maxValue: 1000000000,
        description: '배열 원소',
      },
    ],
    samples: [
      {
        inputText: '4 9\n2 7 11 15',
        expectedOutput: '0 1',
        description: 'nums[0] + nums[1] = 9',
      },
    ],
    timeLimitMs: 1000,
  },
  'pb-1002': {
    id: 'pb-1002',
    title: 'Valid Parentheses',
    description:
      '문자열 s가 올바른 괄호 문자열인지 판별하세요. 여는 괄호는 같은 종류의 닫는 괄호로 닫혀야 합니다.',
    inputFormat: '첫 줄에 괄호 문자열 s가 주어집니다.',
    outputFormat: '올바른 괄호 문자열이면 true, 아니면 false를 출력합니다.',
    constraints: [
      { name: 's.length', minValue: 1, maxValue: 10000, description: '문자열 길이' },
      {
        name: 's[i]',
        minValue: null,
        maxValue: null,
        description: '문자는 (, ), {, }, [, ] 중 하나입니다.',
      },
    ],
    samples: [
      { inputText: '()[]{}', expectedOutput: 'true', description: '모든 괄호가 올바른 순서로 닫힙니다.' },
      { inputText: '(]', expectedOutput: 'false', description: '괄호 종류가 일치하지 않습니다.' },
    ],
    timeLimitMs: 1000,
  },
  'pb-1003': {
    id: 'pb-1003',
    title: 'Sliding Window Max',
    description:
      '정수 배열과 윈도우 크기 k가 주어질 때, 각 윈도우에서 가장 큰 값을 순서대로 구하세요.',
    inputFormat: '첫 줄에 n과 k가 주어집니다.\n둘째 줄에 n개의 정수가 공백으로 주어집니다.',
    outputFormat: '각 윈도우의 최댓값을 공백으로 구분해 출력합니다.',
    constraints: [
      { name: 'n', minValue: 1, maxValue: 100000, description: '배열 길이' },
      { name: 'k', minValue: 1, maxValue: 100000, description: '윈도우 크기' },
    ],
    samples: [
      {
        inputText: '8 3\n1 3 -1 -3 5 3 6 7',
        expectedOutput: '3 3 5 5 6 7',
        description: null,
      },
    ],
    timeLimitMs: 1500,
  },
  'pb-1004': {
    id: 'pb-1004',
    title: 'Coin Change',
    description:
      '동전 종류와 목표 금액이 주어질 때, 목표 금액을 만들기 위해 필요한 최소 동전 개수를 구하세요.',
    inputFormat:
      '첫 줄에 동전 종류 수 n과 목표 금액 amount가 주어집니다.\n둘째 줄에 n개의 동전 가치가 주어집니다.',
    outputFormat: '최소 동전 개수를 출력합니다. 만들 수 없으면 -1을 출력합니다.',
    constraints: [
      { name: 'amount', minValue: 0, maxValue: 10000, description: '목표 금액' },
      { name: 'coin', minValue: 1, maxValue: 10000, description: '동전 가치' },
    ],
    samples: [{ inputText: '3 11\n1 2 5', expectedOutput: '3', description: '5 + 5 + 1' }],
    timeLimitMs: 2000,
  },
  'pb-1005': {
    id: 'pb-1005',
    title: 'Network Delay',
    description:
      '방향 그래프와 시작 노드가 주어질 때, 모든 노드에 신호가 도달하는 데 걸리는 최소 시간을 구하세요.',
    inputFormat: '첫 줄에 간선 수 m, 노드 수 n, 시작 노드 k가 주어집니다.\n다음 m줄에 u v w가 주어집니다.',
    outputFormat: '모든 노드에 도달하는 최단 시간의 최댓값을 출력합니다. 도달할 수 없으면 -1을 출력합니다.',
    constraints: [
      { name: 'n', minValue: 1, maxValue: 1000, description: '노드 수' },
      { name: 'w', minValue: 0, maxValue: 100000, description: '간선 가중치' },
    ],
    samples: [
      {
        inputText: '3 4 2\n2 1 1\n2 3 1\n3 4 1',
        expectedOutput: '2',
        description: null,
      },
    ],
    timeLimitMs: 2500,
  },
}

const createMockError = (message, status = 400) => {
  const error = new Error(message)
  error.response = { status, data: { message } }
  return error
}

const categoryLabel = (category) => {
  const labels = { NOTICE: '공지', FREE: '자유', QUESTION: '질문' }
  return labels[category] || category
}

const toProblemSummary = (problem) => ({
  id: problem.id,
  title: problem.title,
  timeLimitMs: problem.timeLimitMs,
  createdAt: problem.createdAt,
})

const paginate = (items, cursor, size = 10) => {
  const startIndex = cursor ? Number(cursor) : 0
  const safeStart = Number.isFinite(startIndex) ? startIndex : 0
  const pageItems = items.slice(safeStart, safeStart + size)
  const nextIndex = safeStart + pageItems.length
  const hasNext = nextIndex < items.length
  return {
    items: pageItems,
    nextCursor: hasNext ? String(nextIndex) : null,
    hasNext,
  }
}

const offsetPage = (items, page = 0, size = 20) => {
  const safePage = Number.isFinite(Number(page)) ? Number(page) : 0
  const start = safePage * size
  const pageItems = items.slice(start, start + size)
  return {
    items: pageItems,
    page: safePage,
    size,
    totalItems: items.length,
    hasNext: start + pageItems.length < items.length,
  }
}

const getStoredToken = () => localStorage.getItem('accessToken')

export const mockService = {
  async login(email, password) {
    if (!email || !password) throw createMockError('이메일과 비밀번호를 모두 입력해주세요.')
    const nickname = email.split('@')[0] || currentMockUser.nickname
    return {
      token: `mock-token-${Date.now()}`,
      user: { ...currentMockUser, email, nickname },
    }
  },

  async signup(payload) {
    if (!payload.email || !payload.password || !payload.nickname) {
      throw createMockError('회원가입 정보를 모두 입력해주세요.')
    }
    return {
      token: `mock-token-${Date.now()}`,
      user: {
        ...currentMockUser,
        email: payload.email,
        nickname: payload.nickname,
      },
    }
  },

  async restoreDeletedMember(email, password) {
    if (!email || !password) throw createMockError('복구할 계정 정보를 입력해주세요.')
    return {
      token: `mock-token-${Date.now()}`,
      user: { ...currentMockUser, email, nickname: email.split('@')[0] || currentMockUser.nickname },
    }
  },

  async exchangeOAuthCode(code) {
    if (!code) throw createMockError('OAuth code가 없습니다.')
    return { token: `mock-oauth-${Date.now()}`, user: currentMockUser }
  },

  async restoreUser() {
    if (!getStoredToken()) return null
    return currentMockUser
  },

  async fetchMyProfile() {
    return currentMockUser
  },

  async updateMyProfile(payload) {
    return {
      ...currentMockUser,
      ...payload,
    }
  },

  async withdrawMe() {
    return null
  },

  async fetchProblems(params = {}) {
    const published = problemBankProblems.filter((problem) => problem.published).map(toProblemSummary)
    return paginate(published, params.cursor, params.size || 20)
  },

  async fetchProblem(problemId) {
    const problem = problemDetails[String(problemId)]
    if (!problem) throw createMockError('문제를 찾을 수 없습니다.', 404)
    return problem
  },

  async fetchProblemBankProblems(params = {}) {
    return offsetPage(problemBankProblems, params.page, params.size || 20)
  },

  async fetchProblemPublications(params = {}) {
    const published = problemBankProblems.filter((problem) => problem.published)
    return paginate(published, params.cursor, params.size || 20)
  },

  async publishProblem({ problemId }) {
    problemBankProblems = problemBankProblems.map((problem) =>
      problem.id === problemId ? { ...problem, published: true } : problem,
    )
    return problemBankProblems.find((problem) => problem.id === problemId)
  },

  async unpublishProblem(problemId) {
    problemBankProblems = problemBankProblems.map((problem) =>
      problem.id === problemId ? { ...problem, published: false } : problem,
    )
    return null
  },

  async fetchBoardPosts(params = {}) {
    const filtered = params.category
      ? boardPosts.filter((post) => post.category === params.category)
      : boardPosts
    const summaries = filtered.map(({ content: _content, authorId: _authorId, ...summary }) => summary)
    return paginate(summaries, params.cursor, params.size || 10)
  },

  async fetchBoardPost(id) {
    const post = boardPosts.find((item) => Number(item.id) === Number(id))
    if (!post) throw createMockError('게시글을 찾을 수 없습니다.', 404)
    return post
  },

  async createBoardPost(payload) {
    const nextId = Math.max(...boardPosts.map((post) => post.id)) + 1
    const post = {
      id: nextId,
      category: payload.category,
      categoryLabel: categoryLabel(payload.category),
      title: payload.title,
      author: currentMockUser.nickname,
      authorId: currentMockUser.id,
      date: '2026.06.16',
      comments: 0,
      views: 0,
      content: payload.content,
    }
    boardPosts = [post, ...boardPosts]
    commentsByPostId = { ...commentsByPostId, [nextId]: [] }
    return post
  },

  async updateBoardPost(id, payload) {
    const target = boardPosts.find((post) => Number(post.id) === Number(id))
    if (!target) throw createMockError('게시글을 찾을 수 없습니다.', 404)
    const updated = {
      ...target,
      ...payload,
      categoryLabel: categoryLabel(payload.category || target.category),
    }
    boardPosts = boardPosts.map((post) => (post.id === updated.id ? updated : post))
    return updated
  },

  async deleteBoardPost(id) {
    boardPosts = boardPosts.filter((post) => Number(post.id) !== Number(id))
    const nextComments = { ...commentsByPostId }
    delete nextComments[Number(id)]
    commentsByPostId = nextComments
    return null
  },

  async fetchBoardComments(postId, params = {}) {
    return paginate(commentsByPostId[Number(postId)] || [], params.cursor, params.size || 10)
  },

  async createBoardComment(postId, payload) {
    const existing = commentsByPostId[Number(postId)] || []
    const allComments = Object.values(commentsByPostId).flat()
    const nextId = allComments.length ? Math.max(...allComments.map((comment) => comment.id)) + 1 : 1
    const comment = {
      id: nextId,
      postId: Number(postId),
      content: payload.content,
      authorId: currentMockUser.id,
      author: currentMockUser.nickname,
      date: '2026.06.16',
    }
    commentsByPostId = {
      ...commentsByPostId,
      [Number(postId)]: [...existing, comment],
    }
    boardPosts = boardPosts.map((post) =>
      Number(post.id) === Number(postId) ? { ...post, comments: (post.comments || 0) + 1 } : post,
    )
    return comment
  },

  async updateBoardComment(commentId, payload) {
    let updated = null
    commentsByPostId = Object.fromEntries(
      Object.entries(commentsByPostId).map(([postId, comments]) => [
        postId,
        comments.map((comment) => {
          if (Number(comment.id) !== Number(commentId)) return comment
          updated = { ...comment, content: payload.content }
          return updated
        }),
      ]),
    )
    if (!updated) throw createMockError('댓글을 찾을 수 없습니다.', 404)
    return updated
  },

  async deleteBoardComment(commentId) {
    commentsByPostId = Object.fromEntries(
      Object.entries(commentsByPostId).map(([postId, comments]) => [
        postId,
        comments.filter((comment) => Number(comment.id) !== Number(commentId)),
      ]),
    )
    return null
  },
}

import api, { unwrapApiResponse, useMockApi } from '@/api'
import { mockService } from '@/api/mock'

export const fetchProblems = async ({ cursor, size } = {}) => {
  if (useMockApi) return mockService.fetchProblems({ cursor, size })

  const params = {}
  if (cursor) params.cursor = cursor
  if (size) params.size = size

  const response = await api.get('/problems', { params })
  return unwrapApiResponse(response)
}

export const fetchProblem = async (problemId) => {
  if (useMockApi) return mockService.fetchProblem(problemId)

  const response = await api.get(`/problems/${problemId}`)
  return unwrapApiResponse(response)
}

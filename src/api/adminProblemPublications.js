import api, { unwrapApiResponse, useMockApi } from '@/api'
import { mockService } from '@/api/mock'

export const fetchProblemBankProblems = async ({ page, size } = {}) => {
  if (useMockApi) return mockService.fetchProblemBankProblems({ page, size })

  const params = {}
  if (page !== undefined && page !== null) params.page = page
  if (size) params.size = size

  const response = await api.get('/admin/problem-bank/problems', { params })
  return unwrapApiResponse(response)
}

export const fetchProblemPublications = async ({ cursor, size } = {}) => {
  if (useMockApi) return mockService.fetchProblemPublications({ cursor, size })

  const params = {}
  if (cursor) params.cursor = cursor
  if (size) params.size = size

  const response = await api.get('/admin/problem-publications', { params })
  return unwrapApiResponse(response)
}

export const publishProblem = async ({ problemId }) => {
  if (useMockApi) return mockService.publishProblem({ problemId })

  const response = await api.post('/admin/problem-publications', { problemId })
  return unwrapApiResponse(response)
}

export const unpublishProblem = async (problemId) => {
  if (useMockApi) return mockService.unpublishProblem(problemId)

  const response = await api.delete(`/admin/problem-publications/${problemId}`)
  return unwrapApiResponse(response)
}

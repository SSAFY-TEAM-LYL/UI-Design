import api, { unwrapApiResponse, useMockApi } from '@/api'
import { mockService } from '@/api/mock'

export const fetchBoardPosts = async ({ category, cursor, size } = {}) => {
  if (useMockApi) return mockService.fetchBoardPosts({ category, cursor, size })

  const response = await api.get('/boards', {
    params: {
      ...(category ? { category } : {}),
      ...(cursor ? { cursor } : {}),
      ...(size ? { size } : {}),
    },
  })
  return unwrapApiResponse(response)
}

export const fetchBoardPost = async (id) => {
  if (useMockApi) return mockService.fetchBoardPost(id)

  const response = await api.get(`/boards/${id}`)
  return unwrapApiResponse(response)
}

export const createBoardPost = async (payload) => {
  if (useMockApi) return mockService.createBoardPost(payload)

  const response = await api.post('/boards', payload)
  return unwrapApiResponse(response)
}

export const updateBoardPost = async (id, payload) => {
  if (useMockApi) return mockService.updateBoardPost(id, payload)

  const response = await api.put(`/boards/${id}`, payload)
  return unwrapApiResponse(response)
}

export const deleteBoardPost = async (id) => {
  if (useMockApi) return mockService.deleteBoardPost(id)

  const response = await api.delete(`/boards/${id}`)
  return unwrapApiResponse(response)
}

export const fetchBoardComments = async (postId, { cursor, size } = {}) => {
  if (useMockApi) return mockService.fetchBoardComments(postId, { cursor, size })

  const response = await api.get(`/boards/${postId}/comments`, {
    params: {
      ...(cursor ? { cursor } : {}),
      ...(size ? { size } : {}),
    },
  })
  return unwrapApiResponse(response)
}

export const createBoardComment = async (postId, payload) => {
  if (useMockApi) return mockService.createBoardComment(postId, payload)

  const response = await api.post(`/boards/${postId}/comments`, payload)
  return unwrapApiResponse(response)
}

export const updateBoardComment = async (commentId, payload) => {
  if (useMockApi) return mockService.updateBoardComment(commentId, payload)

  const response = await api.put(`/comments/${commentId}`, payload)
  return unwrapApiResponse(response)
}

export const deleteBoardComment = async (commentId) => {
  if (useMockApi) return mockService.deleteBoardComment(commentId)

  const response = await api.delete(`/comments/${commentId}`)
  return unwrapApiResponse(response)
}

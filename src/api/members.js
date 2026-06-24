import api, { unwrapApiResponse, useMockApi } from '@/api'
import { mockService } from '@/api/mock'

export async function fetchMyProfile() {
  if (useMockApi) return mockService.fetchMyProfile()
  return unwrapApiResponse(await api.get('/members/me'))
}

export async function updateMyProfile(payload) {
  if (useMockApi) return mockService.updateMyProfile(payload)
  return unwrapApiResponse(await api.patch('/members/me', payload))
}

export async function withdrawMe(password) {
  if (useMockApi) return mockService.withdrawMe(password)
  return unwrapApiResponse(
    await api.delete('/members/me', {
      data: { password },
    }),
  )
}

import axios from 'axios'
import type { ApiUser, ApiUserCreatePayload, ApiUserUpdatePayload } from './types'

const BASE_URL = 'https://reqres.in/api'

class UserRepository {
  async getUsers(): Promise<ApiUser[]> {
    const response = await axios.get(`${BASE_URL}/users`, { params: { per_page: 12 } })
    return response.data.data as ApiUser[]
  }

  async getUserById(id: number): Promise<ApiUser> {
    const response = await axios.get(`${BASE_URL}/users/${id}`)
    return response.data.data as ApiUser
  }

  async createUser(payload: ApiUserCreatePayload): Promise<ApiUser> {
    const response = await axios.post(`${BASE_URL}/users`, payload)
    return {
      id: Number(response.data.id ?? 0),
      email: payload.email,
      first_name: payload.first_name,
      last_name: payload.last_name
    }
  }

  async updateUser(id: number, payload: ApiUserUpdatePayload): Promise<ApiUser> {
    const response = await axios.put(`${BASE_URL}/users/${id}`, payload)
    return {
      id,
      email: payload.email,
      first_name: payload.first_name,
      last_name: payload.last_name
    }
  }

  async deleteUser(id: number): Promise<void> {
    await axios.delete(`${BASE_URL}/users/${id}`)
  }
}

export default new UserRepository()


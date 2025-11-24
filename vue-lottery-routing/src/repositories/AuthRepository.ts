import axios from 'axios'
import type { LoginPayload } from './types'

const BASE_URL = 'https://reqres.in/api'
const TOKEN_KEY = 'auth_token'

class AuthRepository {
  async login(payload: LoginPayload): Promise<void> {
    const response = await axios.post(`${BASE_URL}/login`, payload)
    const token = response.data.token as string
    window.localStorage.setItem(TOKEN_KEY, token)
  }

  logout(): void {
    window.localStorage.removeItem(TOKEN_KEY)
  }

  isAuthenticated(): boolean {
    return !!window.localStorage.getItem(TOKEN_KEY)
  }
}

export default new AuthRepository()


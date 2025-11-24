export interface ApiUser {
  id: number
  email: string
  first_name: string
  last_name: string
  avatar?: string
}

export interface ApiUserCreatePayload {
  email: string
  first_name: string
  last_name: string
}

export interface ApiUserUpdatePayload extends ApiUserCreatePayload {}

export interface LoginPayload {
  email: string
  password: string
}


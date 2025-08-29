import { useEffect, useState } from 'react'
import { api, setAuthToken } from './api'

export function useAuth() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))

  useEffect(() => {
    if (token) setAuthToken(token)
  }, [token])

  async function login(username: string, password: string) {
    const { data } = await api.post('/auth/token/', { username, password })
    setToken(data.access)
    setAuthToken(data.access)
  }

  function logout() {
    setToken(null); setAuthToken(undefined)
  }

  return { token, login, logout }
}

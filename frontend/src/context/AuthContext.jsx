
import {
  createContext,
  useContext,
  useState,
} from 'react'

const AuthContext = createContext(null)

const API_URL = 'http://127.0.0.1:8000'


export function AuthProvider({ children }) {

  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  const [token, setToken] = useState(() => {
    return sessionStorage.getItem('access_token') || null
  })


  // USER REGISTRATION
  const register = async (name, email, password) => {

    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.detail || 'Registration failed')
    }

    return data
  }


  // USER LOGIN
  const login = async (email, password) => {

    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.detail || 'Login failed')
    }

    sessionStorage.setItem('access_token', data.access_token)
    sessionStorage.setItem('user', JSON.stringify(data.user))

    setToken(data.access_token)
    setUser(data.user)

    return data
  }


  // USER LOGOUT
  const logout = () => {

    sessionStorage.removeItem('access_token')
    sessionStorage.removeItem('user')

    setToken(null)
    setUser(null)
  }


  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token && user),
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}


// ACCESS AUTHENTICATION CONTEXT
export function useAuth() {

  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider'
    )
  }

  return context
}

import { type ReactNode } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

type StoredAuthUser = {
  id?: string
  email?: string
  role?: string
}

type ProtectedRouteProps = {
  children?: ReactNode
}

function getStoredUser(): StoredAuthUser | null {
  const fromLocalStorage = localStorage.getItem('auth_user')
  const fromSessionStorage = sessionStorage.getItem('auth_user')
  const rawUser = fromLocalStorage ?? fromSessionStorage

  if (!rawUser) {
    return null
  }

  try {
    return JSON.parse(rawUser) as StoredAuthUser
  } catch {
    return null
  }
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const location = useLocation()
  const user = getStoredUser()

  const isAuthenticated = Boolean(user?.id && user?.email)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (user?.role !== 'client') {
    return <Navigate to="/unauthorized" replace state={{ from: location.pathname }} />
  }

  if (children) {
    return <>{children}</>
  }

  return <Outlet />
}

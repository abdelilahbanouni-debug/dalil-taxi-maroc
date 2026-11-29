import { useEffect, useState } from 'react'
import { auth } from '../lib/auth'

/** المستخدم الحالي + واش هو مالك التطبيق */
export function useAuthUser() {
  const [user, setUser] = useState(() => auth.getCurrentUser())

  useEffect(() => auth.onAuthChange((next) => setUser(next)), [])

  const isOwner = !!user && auth.isAppOwner()
  return { user, isOwner, signIn: () => auth.signIn() }
}

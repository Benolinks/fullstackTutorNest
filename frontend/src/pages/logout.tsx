import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import api from '../services/authAxios'
import authStore from './store/authStore'

const Logout = () => {
    const navigate = useNavigate()
    const setUser = authStore((state) => state.setUser)

    useEffect(() => {
      const handleLogout = async () => {
        try {
          await api.post('/logout')
        } catch (error) {
          console.error('Logout failed:', error)
        } finally {
          setUser(null)
          navigate('/login', { replace: true })
        }
      }

      handleLogout()
    }, [navigate, setUser])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-sm font-semibold text-gray-600">Logging out...</p>
    </div>
  )
}

export default Logout

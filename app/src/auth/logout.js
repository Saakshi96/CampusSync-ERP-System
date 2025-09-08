import { removeToken } from '@actions/Controllers/TokenController'
import { ROUTES } from '@constants/routes'
import { resetAuth } from '@redux/slices/authSlice'
import { resetUserProfile } from '@redux/slices/userSlice'
import { router } from 'expo-router'
import { useEffect } from 'react'
import { Text, View } from 'react-native'
import { useDispatch } from 'react-redux'
const logout = () => {
  const dispatch = useDispatch()
    useEffect(()=>{
        removeToken()
        dispatch(resetUserProfile())
        dispatch(resetAuth())
        router.replace(ROUTES.LOGIN)
    }, [])
  return (
    <View>
      <Text>logout....</Text>
    </View>
  )
}

export default logout
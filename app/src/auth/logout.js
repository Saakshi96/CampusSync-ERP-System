import { removeToken } from '@actions/Controllers/TokenController'
import { ROUTES } from '@constants/routes'
import { router } from 'expo-router'
import { useEffect } from 'react'
import { Text, View } from 'react-native'

const logout = () => {
    useEffect(()=>{
        removeToken()
        router.push(ROUTES.LOGIN)
    }, [])
  return (
    <View>
      <Text>logout....</Text>
    </View>
  )
}

export default logout
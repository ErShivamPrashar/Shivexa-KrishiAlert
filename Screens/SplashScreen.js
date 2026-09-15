import { ImageBackground, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'

export const SplashScreen = ({navigation}) => {

  useEffect( ()=>{
    setTimeout(()=>{
      navigation.replace('Demo')
    },5000)
},[])

  return (  <View style={{flex:1,backgroundColor:"#1B5E20"}}>
    <ImageBackground
     source={require('../assets/splashScreen.jpeg')}
    resizeMode='cover'
    style={{flex:1}}
    />
  <Text style={{color:"#ffffff",fontWeight:"500",textAlign:"center",fontFamily:"poppins"}}>लोड हो रहा है...</Text>
  </View>
  )
}




const styles = StyleSheet.create({})
import * as React from 'react';
import { Button, View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Login from './Screens/Login'
import Register from './Screens/Register'
import {SplashScreen} from './Screens/SplashScreen'
import Demo from './Screens/Demo'
import Home from './Screens/Home'
import Profile from './Screens/Profile'
import Report from './Screens/Report'
import History from './Screens/History'
import Samuday from './Screens/Samuday'
import Weathershow from './Screens/Weathershow'
import Risk from './Screens/RiskShow'
import Feedback from './Screens/Feedback'
import Sahayta from './Screens/sahayta'
import Fasalselect from './Screens/fasalselect'
import Editprofile from './Screens/editprofile'
import Upay from './Screens/Upay'
import forgot from './Screens/ForgotPassword'



const Stack = createStackNavigator();

export default function App() {
  return (

    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home' >
        <Stack.Screen name="SplashScreen" component={SplashScreen} options={{headerShown:false}}  />

                <Stack.Screen name="Demo" component={Demo} options={{headerShown:false}} />
                
        <Stack.Screen name="Login" component={Login} options={{headerShown:false}} />


      <Stack.Screen name="Register" component={Register} options={{headerShown:false}} />


 <Stack.Screen name="Home" component={Home} options={{headerShown:false}} />

 <Stack.Screen name="Profile" component={Profile} options={{headerShown:false}} />

 <Stack.Screen name="Report" component={Report} options={{headerShown:false}} />

 <Stack.Screen name="History" component={History} options={{headerShown:false}} />

 <Stack.Screen name="Samuday" component={Samuday} options={{headerShown:false}} />
 <Stack.Screen name="Weathershow" component={Weathershow} options={{headerShown:false}} />
 <Stack.Screen name="Risk" component={Risk} options={{headerShown:false}} />
 <Stack.Screen name="Feedback" component={Feedback} options={{headerShown:false}} />
 <Stack.Screen name="Sahayta" component={Sahayta} options={{headerShown:false}} />
 <Stack.Screen name="Editprofile" component={Editprofile} options={{headerShown:false}} />
 <Stack.Screen name="Fasalselect" component={Fasalselect} options={{headerShown:false}} />
 <Stack.Screen name="Upay" component={Upay} options={{headerShown:false}} />
 <Stack.Screen name="forgot" component={forgot} options={{headerShown:false}} />


      </Stack.Navigator>
    </NavigationContainer>
  
  );
}
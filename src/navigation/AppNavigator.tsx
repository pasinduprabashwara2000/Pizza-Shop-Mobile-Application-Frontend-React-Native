import React from 'react';
import { ActivityIndicator, View, StyleSheet} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen'; 

export type RootStackParamsList = {
    Login : undefined,
    SignUp : undefined,
    Home : undefined
}

const Stack = createNativeStackNavigator<RootStackParamsList>();

export default function(){
    const {user, loading} = useAuth();

    if (loading){
        return (
            <View style={style.loading}>
                <ActivityIndicator size="large" color="#2563eb"/>
            </View>
        );

    }

    return (
        <Stack.Navigator screenOptions={{headerShown : false}}>

            {user ? (
                <Stack.Screen name='Home' component={HomeScreen} />
            ) : (
               <>  
               <Stack.Screen name='Login' component={LoginScreen} />
               <Stack.Screen name='SignUp' component={SignupScreen} />
               </>  
            )}
        </Stack.Navigator>
    )

}

const style = StyleSheet.create({
    loading : {
        flex : 1,
        justifyContent : 'center',
        alignItems : 'center'
    }
});
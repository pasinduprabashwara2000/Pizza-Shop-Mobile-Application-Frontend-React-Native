import React, { useState } from 'react';
import {View, Text, StyleSheet, Alert} from 'react-native'
import { useAuth } from '../context/AuthContext';
import CustomButton from '../components/CustomButton';

export default function HomeScreen(){
    const {logout} = useAuth();
    const [loading, setLoading] = useState(false);

    async function handleLogout(){
        try {
            setLoading(true);
            await logout();
            Alert.alert('success', 'Logout Sucessfully');
        } catch(error){
            Alert.alert('error','Unable to Logout');
        } finally {
            setLoading(false);
        }    
    }

    return(
        <View style={{ flex: 1, justifyContent: "center", padding: 22 }}>
            <Text>Welcome Home !</Text>
            <CustomButton title="logout" onPress={handleLogout} loading={loading}/>
        </View>
    );

}


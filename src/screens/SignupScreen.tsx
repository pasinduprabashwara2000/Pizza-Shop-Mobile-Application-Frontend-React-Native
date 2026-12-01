import React, { useState } from 'react';
import {View, Text, StyleSheet, Alert, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView} from 'react-native';
import { useAuth } from '../context/AuthContext';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export default function SignupScreen({navigation} : any){

    const {signup} = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('')
    const [loading , setLoading] = useState(false)

    async function handleSignup(){
        if (!name || !email || !password || !confirmPassword){
            Alert.alert('Error','Please fill all fields');
            return;
        }

        if (password.length < 8) {
            Alert.alert('Error','Password should be at least 8 characters');
            return;
        }

        if (password !== confirmPassword){
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        try {
            setLoading(true);
            await signup({name,email,password});
            Alert.alert('success','Signup Successfully');
        } catch (error) {
            Alert.alert('Signup Failed', error instanceof Error ? error.message : 'Something went wrong');
        } finally {
            setLoading(false);
        }
    }

    return(
        <KeyboardAvoidingView style={style.container} behavior={Platform.OS === 'ios' ? 'padding' :undefined}>
            <ScrollView contentContainerStyle={style.scroll}>
                <View style={style.card}>
                    <Text style={style.logo}>Pizza Shop</Text>
                    <Text style={style.title}>Create Account</Text>
                    <Text style={style.subtitle}>Register to get started</Text>

                    <CustomInput label="Full Name" placeholder="Enter Your Full Name" value={name} onChangeText={setName} />
                    <CustomInput label="Email" placeholder="Enter Your Email Address" value={email} onChangeText={setEmail} />
                    <CustomInput label="password" placeholder="Enter your Password" value={password} onChangeText={setPassword} secureTextEntity/>
                    <CustomInput label="confirmPassword" placeholder="Enter Your Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntity/>

                    <CustomButton title="Create Account" onPress={handleSignup} loading={loading} />
                    
                    <View style={style.footer}>
                        <Text style={style.footerText}>Already have an account ?</Text>
                        <TouchableOpacity onPress={()=>navigation.navigate('Login')}>
                        <Text style={style.link}>Login</Text>
                        </TouchableOpacity>
                    </View>

                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );

}

const style = StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: '#f1f5f9',
    },

    scroll: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 22,
    },

    card: {
        backgroundColor: '#ffffff',
        padding: 25,
        borderRadius: 16,
        elevation: 5,
    },

    logo: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#2563eb',
        textAlign: 'center',
        marginBottom: 25,
    },

    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1e293b',
        textAlign: 'center',
    },

    subtitle: {
        fontSize: 15,
        color: '#64748b',
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 30,
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 25,
    },

    footerText: {
        color: '#2563eb',
        fontWeight: 'bold',
    },

    link: {
        color: '#2563eb',
        fontWeight: 'bold',
    },
});
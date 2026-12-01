import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Alert, Text, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View, TouchableOpacity } from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export default function LoginScreen({ navigation }: any) {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleLogin(){
        if(!email || !password) {
            Alert.alert('Error','Please fill all fields');
            return;
        }

        try{
            setLoading(true);
            await login({email,password});
        }catch(error){
            Alert.alert('Login Failed', error instanceof Error ? error.message : 'Something went wrong');
        } finally {
            setLoading(false);
        }

    }

    return (
        <KeyboardAvoidingView style={style.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView contentContainerStyle={style.scroll}>
                <View style={style.card}>
                    <Text style={style.logo}>Pizza Shop</Text>
                    <Text style={style.title}>Welcome Back !</Text>
                    <Text style={style.subtitle}>Login to Continue</Text>

                    <CustomInput label="Email Address" placeholder="Enter your Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
                    <CustomInput label="Password" placeholder="Enter your Password" value={password} onChangeText={setPassword} secureTextEntity />
                    <CustomButton title="Login" onPress={handleLogin} loading={loading} />

                    <View style={style.footer}>
                        <Text style={style.footerText}>Don't Have An Account ?</Text>
                        <TouchableOpacity onPress={()=>navigation.navigate('SignUp')}>
                            <Text style={style.link}>Sign Up</Text>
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
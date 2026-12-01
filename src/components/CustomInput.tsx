import React from "react";
import {View, Text, TextInput, StyleSheet, KeyboardTypeOptions} from 'react-native';

interface CustomInputProps {
    label : string;
    placeholder : string;
    value : string;
    onChangeText:(text:string) => void;
    secureTextEntity? : boolean;
    keyboardType? : KeyboardTypeOptions;
}

export default function CustomInput({label, placeholder, value, onChangeText, secureTextEntity = false, keyboardType = 'default'} : CustomInputProps){
    return(
        <View style={style.container}>
                <Text style={style.label}>{label}</Text>
                <TextInput style={style.input} placeholder={placeholder} placeholderTextColor="#94a3b8" value={value} onChangeText={onChangeText} secureTextEntry={secureTextEntity} keyboardType={keyboardType} autoCapitalize="none"/>
        </View>
    )
}

const style = StyleSheet.create({
    container : {
       marginBottom : 18, 
    },

    label : {
        fontSize : 14,
        fontWeight : '600',
        color : '#334155',
        marginBottom : 8
    },

    input : {
        height : 52,
        borderWidth : 1,
        borderColor : '#cdb5e1',
        borderRadius : 10,
        paddingHorizontal : 15,
        fontSize : 15,
        color : '#1e293b',
        backgroundColor : '#ffffff',
    },


});
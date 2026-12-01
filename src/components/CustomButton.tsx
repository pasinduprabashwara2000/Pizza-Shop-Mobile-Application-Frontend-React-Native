import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator} from 'react-native';

interface CustomButtonProps{
    title : string;
    onPress: () => void;
    loading? : boolean;
}

export default function CustomButton({title, onPress, loading=false,} : CustomButtonProps){
    return(
        <TouchableOpacity style={style.button} onPress={onPress} disabled={loading} activeOpacity={0.8}>
            {loading ? (
                <ActivityIndicator color="#ffffff" />) : (
                    <Text style={style.buttonText}>{title}</Text>
            )}
        </TouchableOpacity>    
    )
}

const style = StyleSheet.create({
    button : {
        height : 52,
        backgroundColor : '#2563eb',
        justifyContent : 'center',
        alignItems : 'center',
        borderRadius : 10,
        marginTop : 10,   
    },

    buttonText : {
        color : '#ffffff',
        fontSize : 16,
        fontWeight : 'bold',    
    },
});

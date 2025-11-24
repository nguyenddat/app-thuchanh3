import React, { useState } from 'react';
import { Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const LoginScreen: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [usernameError, setUsernameError] = useState('');
    const [passwordError, setPasswordError] = useState('');

    const validate = (): boolean => {
        let valid = true;
        setUsernameError('');
        setPasswordError('');

        if (username.trim() === '') {
            setUsernameError('Tên đăng nhập không được bỏ trống.');
            valid = false;
        }

        if (password === '') {
            setPasswordError('Mật khẩu không được bỏ trống.');
            valid = false;
        }
        return valid;
    };

    const handleLogin = () => {
        if (validate()) {
            const successMessage = `Đăng nhập thành công với Username: ${username}`;
            if (Platform.OS === 'web') {
                console.log('Thành công:', successMessage);
            } else {
                Alert.alert('Thành công', successMessage, [{ text: 'OK' }]);
            }
        } else {
            const errorMessage = 'Vui lòng kiểm tra lại Tên đăng nhập và Mật khẩu.';
            if (Platform.OS === 'web') {
                console.error('Lỗi đăng nhập:', errorMessage);
            } else {
                Alert.alert('Lỗi đăng nhập', errorMessage, [{ text: 'Đóng' }]);
            }
        }
    };
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Đăng Nhập Hệ Thống</Text>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Tên đăng nhập:</Text>
                <TextInput
                    style={[styles.input, usernameError ? styles.inputError : {}]}
                    value={username}
                    onChangeText={setUsername}
                    placeholder="Nhập tên đăng nhập"
                    autoCapitalize="none"
                />
                {usernameError ? <Text style={styles.errorText}>{usernameError}</Text> : null}
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Mật khẩu:</Text>
                <TextInput
                    style={[styles.input, passwordError ? styles.inputError : {}]}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Nhập mật khẩu"
                    secureTextEntry // Để ẩn mật khẩu
                />
                {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}
            </View>

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Đăng Nhập</Text>
            </TouchableOpacity>
        </View>
    );
}

// LoginScreen.tsx (Tiếp tục)
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 30,
        backgroundColor: '#f8f9fa',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 40,
        textAlign: 'center',
        color: '#343a40',
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
        fontWeight: '600',
        color: '#495057',
    },
    input: {
        height: 50,
        borderColor: '#ced4da',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        backgroundColor: '#fff',
        fontSize: 16,
    },
    inputError: {
        borderColor: '#dc3545', // Đổi màu viền khi có lỗi
    },
    errorText: {
        color: '#dc3545',
        marginTop: 5,
        fontSize: 13,
    },
    button: {
        backgroundColor: '#007bff',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default LoginScreen;
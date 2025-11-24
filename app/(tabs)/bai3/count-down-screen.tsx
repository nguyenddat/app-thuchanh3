// CountdownScreen.tsx
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, Vibration, View } from 'react-native';

const CountdownScreen: React.FC = () => {
    const [inputSeconds, setInputSeconds] = useState(''); // Giá trị nhập từ TextInput
    const [timeLeft, setTimeLeft] = useState(0); // Số giây còn lại (chuyển đổi từ input)
    const [isRunning, setIsRunning] = useState(false); // Trạng thái đếm ngược

    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const formatTime = (totalSeconds: number): string => {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    // 2. LOGIC ĐẾM NGƯỢC (useEffect)
    useEffect(() => {
        if (isRunning && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft((prevTime) => prevTime - 1);
            }, 1000);
        } else if (timeLeft === 0 && isRunning) {
            stopCountdown(true);
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isRunning, timeLeft]);

    const startCountdown = () => {
        const initialSeconds = parseInt(inputSeconds, 10);
        
        if (isNaN(initialSeconds) || initialSeconds <= 0) {
            Alert.alert('Lỗi', 'Vui lòng nhập số giây hợp lệ (> 0).');
            return;
        }

        setTimeLeft(initialSeconds);
        setIsRunning(true);
    };
    
    const stopCountdown = (isFinished = false) => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        setIsRunning(false);

        if (isFinished) {
            Alert.alert("HẾT GIỜ!", "Time's up", [{ text: 'OK' }]);
            
            const DURATION = 1000;
            const PATTERN = [0, 1000, 500, 1000];
            
            if (Platform.OS === 'android') {
                Vibration.vibrate(DURATION);
            } else {
                Vibration.vibrate(PATTERN, false);
            }
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Đồng Hồ Đếm Ngược</Text>
            
            {/* INPUT */}
            <View style={styles.inputContainer}>
                 <TextInput
                    style={styles.input}
                    onChangeText={setInputSeconds}
                    value={inputSeconds}
                    placeholder="Nhập số giây (vd: 60)"
                    keyboardType="numeric" // Chỉ cho phép nhập số
                    editable={!isRunning} // Không cho chỉnh sửa khi đang chạy
                />
            </View>

            {/* HIỂN THỊ THỜI GIAN */}
            <Text style={styles.timeDisplay}>{formatTime(timeLeft)}</Text>

            {/* NÚT START/STOP */}
            <View style={styles.buttonContainer}>
                {isRunning ? (
                    <TouchableOpacity 
                        style={[styles.button, styles.stopButton]} 
                        onPress={() => stopCountdown(false)}
                    >
                        <Text style={styles.buttonText}>Dừng (Stop)</Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity 
                        style={styles.button} 
                        onPress={startCountdown}
                    >
                        <Text style={styles.buttonText}>Bắt đầu (Start)</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 30,
        color: '#333',
    },
    inputContainer: {
        width: '80%',
        marginBottom: 30,
    },
    input: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 15,
        textAlign: 'center',
        fontSize: 18,
        backgroundColor: '#fff',
    },
    timeDisplay: {
        fontSize: 64,
        fontWeight: '300',
        marginBottom: 50,
        color: '#007bff',
    },
    buttonContainer: {
        width: '60%',
    },
    button: {
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        backgroundColor: '#28a745',
    },
    stopButton: {
        backgroundColor: '#dc3545',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default CountdownScreen;
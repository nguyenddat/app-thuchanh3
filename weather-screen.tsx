// WeatherScreen.tsx
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    Keyboard,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

// --- QUAN TRỌNG ---
// Thay thế 'YOUR_API_KEY' bằng API Key của bạn từ OpenWeatherMap
const API_KEY = 'YOUR_API_KEY';
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

interface WeatherData {
    name: string;
    main: {
        temp: number;
        humidity: number;
    };
    weather: {
        description: string;
        icon: string;
    }[];
}

const WeatherScreen: React.FC = () => {
    const [city, setCity] = useState('');
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchWeather = async () => {
        if (city.trim() === '') {
            setError('Vui lòng nhập tên thành phố.');
            return;
        }

        if (API_KEY === 'YOUR_API_KEY') {
            Alert.alert('Lỗi cấu hình', 'Vui lòng thay thế YOUR_API_KEY bằng API Key của bạn trong mã nguồn.');
            return;
        }

        setLoading(true);
        setError(null);
        setWeatherData(null);
        Keyboard.dismiss();

        try {
            const url = `${API_BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=vi`;
            const response = await fetch(url);
            const data = await response.json();

            if (response.ok) {
                setWeatherData(data);
            } else {
                setError(data.message || 'Không tìm thấy thành phố. Vui lòng thử lại.');
            }
        } catch (e) {
            console.error(e);
            setError('Đã xảy ra lỗi khi kết nối tới máy chủ. Vui lòng kiểm tra kết nối mạng.');
        } finally {
            setLoading(false);
        }
    };

    const renderWeatherInfo = () => {
        if (loading) {
            return <ActivityIndicator size="large" color="#007bff" style={styles.indicator} />;
        }

        if (error) {
            return <Text style={styles.errorText}>{error}</Text>;
        }

        if (weatherData) {
            const { name, main, weather } = weatherData;
            const iconCode = weather[0].icon;
            const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

            return (
                <View style={styles.weatherContainer}>
                    <Text style={styles.cityName}>{name}</Text>
                    <Image source={{ uri: iconUrl }} style={styles.weatherIcon} />
                    <Text style={styles.description}>{weather[0].description}</Text>
                    <Text style={styles.temperature}>{Math.round(main.temp)}°C</Text>
                    <Text style={styles.humidity}>Độ ẩm: {main.humidity}%</Text>
                </View>
            );
        }

        return <Text style={styles.helperText}>Nhập tên thành phố để xem thời tiết</Text>;
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Dự Báo Thời Tiết 🌤️</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Nhập tên thành phố (ví dụ: Hanoi)"
                    value={city}
                    onChangeText={setCity}
                    onSubmitEditing={fetchWeather}
                />
                <TouchableOpacity style={styles.button} onPress={fetchWeather}>
                    <Text style={styles.buttonText}>Tìm Kiếm</Text>
                </TouchableOpacity>
            </View>

            {renderWeatherInfo()}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#eef5ff',
        alignItems: 'center',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1c3a5e',
        marginBottom: 20,
        marginTop: 30,
    },
    inputContainer: {
        flexDirection: 'row',
        width: '100%',
        marginBottom: 20,
    },
    input: {
        flex: 1,
        height: 50,
        borderColor: '#b0c4de',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        backgroundColor: '#fff',
        marginRight: 10,
    },
    button: {
        backgroundColor: '#007bff',
        paddingHorizontal: 20,
        height: 50,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    indicator: {
        marginTop: 50,
    },
    errorText: {
        color: '#d9534f',
        marginTop: 20,
        fontSize: 16,
        textAlign: 'center',
    },
    helperText: {
        color: '#5a7d9a',
        marginTop: 20,
        fontSize: 16,
    },
    weatherContainer: {
        alignItems: 'center',
        marginTop: 20,
        padding: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: 15,
    },
    cityName: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1c3a5e',
    },
    weatherIcon: {
        width: 100,
        height: 100,
    },
    temperature: {
        fontSize: 52,
        fontWeight: '200',
        color: '#1c3a5e',
    },
    description: {
        fontSize: 18,
        color: '#345a85',
        textTransform: 'capitalize',
        marginBottom: 10,
    },
    humidity: {
        fontSize: 16,
        color: '#345a85',
        marginTop: 10,
    },
});

export default WeatherScreen;
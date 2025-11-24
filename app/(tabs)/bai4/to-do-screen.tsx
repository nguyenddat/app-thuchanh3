import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    Keyboard, Platform,
    StyleSheet,
    Text, TextInput,
    TouchableOpacity,
    View
} from 'react-native';

import Todo from './types';

const TODO_STORAGE_KEY = '@TodoApp:tasks';
const ToDoApp: React.FC = () => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [newTodoTitle, setNewTodoTitle] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

    // 1. Tải dữ liệu khi khởi tạo
    useEffect(() => {
        loadTodos();
    }, []);

    // Hàm tải dữ liệu từ AsyncStorage
    const loadTodos = async () => {
        try {
            const storedTodos = await AsyncStorage.getItem(TODO_STORAGE_KEY);
            if (storedTodos !== null) {
                setTodos(JSON.parse(storedTodos));
            }
        } catch (error) {
            console.error('Lỗi khi tải dữ liệu To-Do:', error);
        }
    };

    // Hàm lưu dữ liệu vào AsyncStorage
    const saveTodos = async (currentTodos: Todo[]) => {
        try {
            await AsyncStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(currentTodos));
        } catch (error) {
            console.error('Lỗi khi lưu dữ liệu To-Do:', error);
        }
    };

    // THÊM (CREATE) / SỬA (UPDATE) công việc
    const handleAddOrUpdateTodo = () => {
        if (newTodoTitle.trim() === '') {
            Alert.alert('Lỗi', 'Tên công việc không được để trống!');
            return;
        }

        if (isEditing && editingTodo) {
            // Logic SỬA (UPDATE)
            const updatedTodos = todos.map((todo) =>
                todo.id === editingTodo.id ? { ...todo, title: newTodoTitle.trim() } : todo
            );
            setTodos(updatedTodos);
            saveTodos(updatedTodos);
            // Reset trạng thái sửa
            setIsEditing(false);
            setEditingTodo(null);
        } else {
            // Logic THÊM (CREATE)
            const newTodo: Todo = {
                id: Date.now().toString(),
                title: newTodoTitle.trim(),
                completed: false,
            };
            setTodos((prevTodos) => [...prevTodos, newTodo]);
        }

        // Reset TextInput và ẩn bàn phím
        setNewTodoTitle('');
        Keyboard.dismiss();
    };

    // Done
    const toggleTodoCompleted = (id: string) => {
        const updatedTodos = todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        setTodos(updatedTodos);
        saveTodos(updatedTodos);
    };

    // XÓA
    const deleteTodo = (id: string) => {
        Alert.alert(
            'Xác nhận Xóa',
            'Bạn có chắc chắn muốn xóa công việc này?',
            [
                { text: 'Hủy', style: 'cancel' },
                { text: 'Xóa', style: 'destructive', onPress: () => {
                    const updatedTodos = todos.filter((todo) => todo.id !== id);
                    setTodos(updatedTodos);
                    saveTodos(updatedTodos);
                }},
            ]
        );
    };

    // SỬA
    const startEdit = (todo: Todo) => {
        setIsEditing(true);
        setEditingTodo(todo);
        setNewTodoTitle(todo.title);
    };
    // Component hiển thị từng công việc
    const renderTodoItem = ({ item }: { item: Todo }) => (
        <View style={styles.todoItem}>
            <TouchableOpacity style={styles.checkButton} onPress={() => toggleTodoCompleted(item.id)}>
                <Text style={item.completed ? styles.checked : styles.unchecked}>
                    {item.completed ? '✅' : '☐'}
                </Text>
            </TouchableOpacity>
            
            <Text style={[styles.todoText, item.completed && styles.completedText]} numberOfLines={1}>
                {item.title}
            </Text>

            <View style={styles.actions}>
                <TouchableOpacity style={styles.editButton} onPress={() => startEdit(item)}>
                    <Text style={styles.editText}>Sửa</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteButton} onPress={() => deleteTodo(item.id)}>
                    <Text style={styles.deleteText}>Xóa</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    // Giao diện chính của ứng dụng
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ứng Dụng To-Do 📝</Text>

            {/* Form Thêm/Sửa */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder={isEditing ? "Sửa tên công việc..." : "Thêm công việc mới..."}
                    value={newTodoTitle}
                    onChangeText={setNewTodoTitle}
                    onSubmitEditing={handleAddOrUpdateTodo} // Cho phép thêm bằng cách nhấn Enter
                />
                <TouchableOpacity 
                    style={styles.actionButton} 
                    onPress={handleAddOrUpdateTodo}
                >
                    <Text style={styles.actionButtonText}>
                        {isEditing ? 'Lưu' : 'Thêm'}
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Danh sách Công việc */}
            <FlatList
                data={todos}
                renderItem={renderTodoItem}
                keyExtractor={(item) => item.id}
                style={styles.list}
                contentContainerStyle={{ paddingBottom: 20 }}
            />
        </View>
    );
};

// ToDoApp.tsx (Tiếp tục)
const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: Platform.OS === 'android' ? 40 : 60,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#1e90ff',
    },
    inputContainer: {
        flexDirection: 'row',
        paddingHorizontal: 15,
        marginBottom: 20,
    },
    input: {
        flex: 1,
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        backgroundColor: '#fff',
        marginRight: 10,
        fontSize: 16,
    },
    actionButton: {
        backgroundColor: '#1e90ff',
        padding: 10,
        borderRadius: 8,
        justifyContent: 'center',
    },
    actionButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    list: {
        flex: 1,
        paddingHorizontal: 15,
    },
    todoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 8,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    checked: {
        fontSize: 18,
        opacity: 0.5,
    },
    unchecked: {
        fontSize: 18,
        opacity: 1,
    },
    checkButton: {
        paddingRight: 15,
    },
    todoText: {
        flex: 1,
        fontSize: 16,
        color: '#333',
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#999',
    },
    actions: {
        flexDirection: 'row',
        marginLeft: 10,
    },
    editButton: {
        marginLeft: 8,
        padding: 5,
    },
    editText: {
        color: '#ffc107',
        fontWeight: '600',
    },
    deleteButton: {
        marginLeft: 8,
        padding: 5,
    },
    deleteText: {
        color: '#dc3545',
        fontWeight: '600',
    },
});

export default ToDoApp;
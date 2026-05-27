import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet} from 'react-native';

const Buoi2_Bai3 = () => {
    // Khởi tạo state cho name và age (Yêu cầu bài 3)
    const [name, setName] = useState('Lê Đại Nghĩa');
    const [age, setAge] = useState('20');

    const sayHello = () => {
        // Hiển thị Alert bao gồm cả tên và tuổi từ state
        Alert.alert('Thông báo', `Hello ${name}, bạn ${age} tuổi!`);
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.titleText}>Bài tập 3: State</Text>

                {/* Ô nhập liệu để thay đổi state name */}
                <TextInput
                    placeholder="Nhập tên của bạn"
                    value={name}
                    onChangeText={text => {
                        console.log('Name input changed:', text);
                        setName(text);
                    }}
                    style={styles.input}
                />

                {/* Ô nhập liệu để thay đổi state age */}
                <TextInput
                    placeholder="Nhập tuổi của bạn"
                    value={age}
                    onChangeText={text => {
                        console.log('Age input changed:', text);
                        setAge(text);
                    }}
                    keyboardType="numeric"
                    style={styles.input}
                />

                <View style={styles.displayArea}>
                    <Text style={styles.helloText}>Hello {name || '...'}</Text>
                </View>

                <View style={styles.buttonWrapper}>
                    <Button title="Nhấn vào đây" onPress={sayHello} color="#1976d2" />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#e3f2fd', // Nền xanh dương nhạt dịu mắt
    },
    card: {
        backgroundColor: '#ffffff',
        width: '85%',
        padding: 25,
        borderRadius: 20,
        elevation: 4,
        alignItems: 'center',
    },
    titleText: {
        fontSize: 14,
        color: '#64b5f6',
        fontWeight: 'bold',
        marginBottom: 20,
        textTransform: 'uppercase',
    },
    input: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#bbdefb',
        padding: 10,
        marginBottom: 15,
        borderRadius: 10,
        backgroundColor: '#fafafa',
    },
    displayArea: { marginVertical: 20 },
    helloText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1565c0',
    },
    buttonWrapper: { width: '100%' },
});

export default Buoi2_Bai3;
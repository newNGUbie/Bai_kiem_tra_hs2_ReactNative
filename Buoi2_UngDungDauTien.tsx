import React from 'react';
import { View, Text, Button, Alert, StyleSheet } from 'react-native';

// Khai báo kiểu dữ liệu cho Props (cho chuẩn TypeScript)
interface Props {
    name: string;
    age: number;
}

const Buoi2_UngDungDauTien = (props: Props) => {
    const showAlert = () => {
        // Lấy name từ props để hiển thị Alert
        Alert.alert('Thông báo', `Hello ${props.name}`);
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.titleText}>Thông tin sinh viên</Text>

                {/* Hiển thị dữ liệu nhận từ props */}
                <Text style={styles.nameText}>Họ tên: {props.name}</Text>
                <Text style={styles.ageText}>Tuổi của tôi: {props.age}</Text>

                <View style={styles.buttonContainer}>
                    <Button title="Gửi lời chào" onPress={showAlert} color="#2e7d32" />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1, // Chiếm toàn bộ màn hình
        justifyContent: 'center', // Căn giữa theo chiều dọc
        alignItems: 'center',     // Căn giữa theo chiều ngang
        backgroundColor: '#e8f5e9', // Màu xanh Mint dịu mắt
    },
    card: {
        backgroundColor: '#ffffff',
        width: '85%',
        padding: 25,
        borderRadius: 20,
        alignItems: 'center',
        elevation: 4, // Bóng đổ Android
        shadowColor: '#000', // Bóng đổ iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    titleText: {
        fontSize: 14,
        color: '#81c784',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        marginBottom: 20,
    },
    nameText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1b5e20',
        marginBottom: 5,
    },
    ageText: {
        fontSize: 18,
        color: '#4caf50',
        marginBottom: 25,
    },
    buttonContainer: {
        width: '100%',
        marginTop: 10,
    },
});

export default Buoi2_UngDungDauTien;
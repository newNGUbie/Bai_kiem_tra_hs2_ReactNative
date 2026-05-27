import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function LightControl(props: any) {

  let bulbColor = 'red';

  // Xác định màu sắc bóng đèn dựa trên trạng thái và độ sáng
  if (props.lightOn) {

    if (props.brightness >= 80) {
      bulbColor = '#00ff00';
    }
    else if (props.brightness >= 50) {
      bulbColor = '#00cc00';
    }
    else if (props.brightness >= 20) {
      bulbColor = '#009900';
    }
    else {
      bulbColor = '#006600';
    }

  }

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        COMPONENT CON
      </Text>

      {/* Bóng đèn */}

      <View style={styles.lightArea}>

        <View
          style={[
            styles.circle,
            {
              backgroundColor: bulbColor
            }
          ]}
        />

        <View style={styles.line} />

      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={props.onToggle}
      >
        <Text style={styles.buttonText}>
          {props.lightOn ? 'Tắt Đèn' : 'Bật Đèn'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={props.onIncrease}
      >
        <Text style={styles.buttonText}>
          Tăng Độ Sáng
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={props.onDecrease}
      >
        <Text style={styles.buttonText}>
          Giảm Độ Sáng
        </Text>
      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    width: 300,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center'
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20
  },

  lightArea: {
    alignItems: 'center',
    marginBottom: 20
  },

  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: 'black'
  },

  line: {
    width: 10,
    height: 60,
    backgroundColor: 'black'
  },

  button: {
    backgroundColor: '#444',
    width: 180,
    padding: 12,
    marginTop: 10,
    borderRadius: 8
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16
  }

});
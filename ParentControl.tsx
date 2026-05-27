import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LightControl from './LightControl';

export default function ParentControl() {

  const [lightOn, setLightOn] = useState(false);
  const [brightness, setBrightness] = useState(0);


    // Bật/tắt đèn
  const toggleLight = () => {

    if (lightOn) {
      setLightOn(false);
      setBrightness(0);
    } else {
      setLightOn(true);
      setBrightness(50);
    }

  };

  // Tăng độ sáng
  const increaseBrightness = () => {

    if (!lightOn) return;

    if (brightness < 100) {
      setBrightness(brightness + 10);
    }

  };

  // Giảm độ sáng
  const decreaseBrightness = () => {

    if (!lightOn) return;

    if (brightness > 10) {
      setBrightness(brightness - 10);
    }

  };

  return (
    <View style={styles.container}>

      <Text style={styles.parentText}>
        COMPONENT CHA
      </Text>

        // Trạng thái đèn
      <Text
        style={{
          fontSize: 22,
          fontWeight: 'bold',
          color: lightOn ? 'green' : 'red',
          marginBottom: 10
        }}
      >
        {lightOn ? 'Đèn Đang Bật' : 'Đèn Đang Tắt'}
      </Text>

      <Text style={styles.brightnessText}>
        Độ sáng: {brightness}
      </Text>
    
      <LightControl
        lightOn={lightOn}
        brightness={brightness}
        onToggle={toggleLight}
        onIncrease={increaseBrightness}
        onDecrease={decreaseBrightness}
      />

    </View>
  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ddd'
  },

  parentText: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20
  },

  brightnessText: {
    fontSize: 18,
    marginBottom: 20
  }

});
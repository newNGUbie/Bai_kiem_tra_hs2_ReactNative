import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { RadioButton } from 'react-native-paper';

export const Test = () => {

  const [a, setA] = useState('')
  const [b, setB] = useState('')
  
  const [c, setC] = useState(0)
  const [error, setError] = useState<string>('')

  const [checked, setChecked] = useState('');
  return (

    <View style={styles.container}>
      <View style={{ marginBottom: 20, borderWidth: 1, borderColor: 'red' , padding: 10, borderBottomWidth: 1}}>
        <TextInput
          placeholder='nhập số a'
          value={a}
          onChangeText={setA}
          keyboardType='numeric'
          style={{ marginBottom: 10 }}  
        />

        <TextInput
          placeholder='nhập số b'
          value={b}
          onChangeText={setB}
          keyboardType='numeric'
          style={{ marginBottom: 10 }}
        />
      </View>
      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Text>{error || `Kết quả: ${c}`}</Text>
      </View>


    

      {/* <View style={{ flexDirection: 'row', marginTop: 20 , justifyContent: 'center', alignItems: 'center' }}>
        <TouchableOpacity style={styles.button} 
          onPress={() => { setC(Number(a) + Number(b)) ; setError('') }}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}
          onPress={() => { setC(Number(a) - Number(b)) ; setError('') }}
        >
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}
          onPress={() => { setC(Number(a) * Number(b)) ; setError('') }}
        >
          <Text style={styles.buttonText}>*</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}
          onPress={() => {
            if (Number(b) === 0) {
              setError('Không thể chia cho 0');
              setC(0);
            } else {
              setError('');
              setC(Number(a) / Number(b));
            }
          }}>
          <Text style={styles.buttonText}>/</Text>
        </TouchableOpacity>
      </View> */}


      <View style={{ flexDirection: 'row', marginTop: 20 , justifyContent: 'center', alignItems: 'center' }}>
        <RadioButton 
          value="option1"
          status={checked === 'option1' ? 'checked' : 'unchecked'}
          onPress={() => { setChecked('option1'); setC(Number(a) + Number(b)); setError('') }}
        />
        <Text>Cộng</Text>

        <RadioButton 
          value="option2"
          status={checked === 'option2' ? 'checked' : 'unchecked'}
          onPress={() => { setChecked('option2'); setC(Number(a) - Number(b)); setError('') }}
        />
        <Text>Trừ</Text>

        <RadioButton 
          value="option3"
          status={checked === 'option3' ? 'checked' : 'unchecked'}
          onPress={() => { setChecked('option3'); setC(Number(a) * Number(b)); setError('') }}
        />
        <Text>Nhân</Text>

        <RadioButton 
          value="option4"
          status={checked === 'option4' ? 'checked' : 'unchecked'}
          onPress={() => {
            if (Number(b) === 0) {
              setChecked('option4');
              setError('Không thể chia cho 0');
              setC(0);
            } else {
              setChecked('option4');
              setError('');
              setC(Number(a) / Number(b));
            }
          }}
        />
        <Text>Chia</Text>
      </View>


    </View>

    
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  button: {
    backgroundColor: '#1976d2',
    width: 50,
    height: 50,
    padding: 10,
    margin: 5,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
  },
});

export default Test;

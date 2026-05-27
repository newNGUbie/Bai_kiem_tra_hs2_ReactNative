import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

type ChildProps = {
  parentName: string;
  parentAge: string;
  onApplyChanges: (newName: string, newAge: string) => void;
};

const ChildComponent = ({ parentName, parentAge, onApplyChanges }: ChildProps) => {
  const [draftName, setDraftName] = useState(parentName);
  const [draftAge, setDraftAge] = useState(parentAge);

  const handleApply = () => {
    onApplyChanges(draftName, draftAge);
  };

  return (
    <View style={styles.childCard}>
      <Text style={styles.cardTitle}>Component Con</Text>

      <Text style={styles.label}>Tên từ component cha</Text>
      <TextInput value={parentName} editable={false} style={[styles.input, styles.disabledInput]} />

      <Text style={styles.label}>Tuổi từ component cha</Text>
      <TextInput value={parentAge} editable={false} style={[styles.input, styles.disabledInput]} />

      <Text style={styles.label}>Sửa tên cha</Text>
      <TextInput
        placeholder="Nhập tên mới"
        value={draftName}
        onChangeText={setDraftName}
        style={styles.input}
      />

      <Text style={styles.label}>Sửa tuổi cha</Text>
      <TextInput
        placeholder="Nhập tuổi mới"
        value={draftAge}
        onChangeText={setDraftAge}
        keyboardType="numeric"
        style={styles.input}
      />

      <View style={styles.buttonWrapper}>
        <Button title="Sửa" onPress={handleApply} color="#1976d2" />
      </View>
    </View>
  );
};

const Buoi4_5 = () => {
  const [name, setName] = useState('Nguyễn Văn A');
  const [age, setAge] = useState('18');

  const handleApplyChanges = (newName: string, newAge: string) => {
    setName(newName);
    setAge(newAge);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Component Cha</Text>

        <Text style={styles.label}>Họ tên</Text>
        <TextInput
          placeholder="Nhập họ tên"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        <Text style={styles.label}>Tuổi</Text>
        <TextInput
          placeholder="Nhập tuổi"
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
          style={styles.input}
        />
      </View>

      <ChildComponent parentName={name} parentAge={age} onApplyChanges={handleApplyChanges} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e3f2fd',
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
  },
  childCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1565c0',
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    color: '#424242',
  },
  input: {
    borderWidth: 1,
    borderColor: '#90caf9',
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    backgroundColor: '#fafafa',
  },
  disabledInput: {
    backgroundColor: '#e3f2fd',
  },
  buttonWrapper: {
    marginTop: 8,
  },
});

export default Buoi4_5;

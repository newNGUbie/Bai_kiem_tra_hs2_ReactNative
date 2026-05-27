/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import React from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';

// Các bài khác - bỏ chú thích để chạy
// import Buoi2_Bai3 from './Buoi2_Bai3';
// import Buoi4_5 from './Buoi4_5';

// Bài đang chạy
// import Buoi4_5_Basic from './Buoi4_5_Basic';

import ParentControl from './ParentControl';

function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#e3f2fd" />
      <ParentControl />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
});

export default App;

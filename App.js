import React, { useState } from 'react';
import { SafeAreaView, View, Text, Button, StyleSheet } from 'react-native';

import ContextDemo from './src/screens/ContextDemo';
import ReduxDemo from './src/screens/ReduxDemo';
import { CounterProvider } from './src/context/CounterContext';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './src/redux/store';

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'context' | 'redux'

  return (
    // Wrap providers around app so both demos can use their providers
    <CounterProvider>
      <ReduxProvider store={store}>
        <SafeAreaView style={styles.container}>
          {screen === 'home' && (
            <View style={styles.center}>
              <Text style={styles.title}>Counter Demo — Choose a screen</Text>
              <View style={styles.spacer} />
              <Button title="Context API Demo" onPress={() => setScreen('context')} />
              <View style={styles.spacer} />
              <Button title="Redux Toolkit Demo" onPress={() => setScreen('redux')} />
            </View>
          )}

          {screen === 'context' && (
            <ContextDemo onBack={() => setScreen('home')} />
          )}

          {screen === 'redux' && (
            <ReduxDemo onBack={() => setScreen('home')} />
          )}
        </SafeAreaView>
      </ReduxProvider>
    </CounterProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 8 },
  spacer: { height: 12 }
});

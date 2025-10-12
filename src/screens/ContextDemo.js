import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useCounterContext } from '../context/CounterContext';

export default function ContextDemo({ onBack }) {
  // Local state with useState
  const [localCount, setLocalCount] = useState(0);

  // Global state via Context + useReducer
  const { state, dispatch } = useCounterContext();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Context API Demo</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Local state (useState)</Text>
        <Text style={styles.value}>{localCount}</Text>
        <View style={styles.row}>
          <Button title="+1" onPress={() => setLocalCount(c => c + 1)} />
          <View style={{ width: 10 }} />
          <Button title="-1" onPress={() => setLocalCount(c => c - 1)} />
          <View style={{ width: 10 }} />
          <Button title="Reset" onPress={() => setLocalCount(0)} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Global state (useContext + useReducer)</Text>
        <Text style={styles.value}>{state.count}</Text>
        <View style={styles.row}>
          <Button title="+1" onPress={() => dispatch({ type: 'increment' })} />
          <View style={{ width: 10 }} />
          <Button title="-1" onPress={() => dispatch({ type: 'decrement' })} />
          <View style={{ width: 10 }} />
          <Button title="Reset" onPress={() => dispatch({ type: 'reset' })} />
        </View>
      </View>

      <View style={{ height: 20 }} />
      <Button title="Back" onPress={onBack} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center' },
  header: { fontSize: 22, fontWeight: '700', marginBottom: 18 },
  section: { width: '100%', marginBottom: 14, padding: 12, borderWidth: 1, borderRadius: 8, borderColor: '#ddd' },
  label: { fontSize: 16, fontWeight: '600' },
  value: { fontSize: 28, marginVertical: 8, textAlign: 'center' },
  row: { flexDirection: 'row', justifyContent: 'center' }
});

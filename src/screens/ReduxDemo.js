import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from '../redux/store';

export default function ReduxDemo({ onBack }) {
  const count = useSelector((state) => state.counter.count);
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Redux Toolkit Demo</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Global state (Redux)</Text>
        <Text style={styles.value}>{count}</Text>
        <View style={styles.row}>
          <Button title="+1" onPress={() => dispatch(increment())} />
          <View style={{ width: 10 }} />
          <Button title="-1" onPress={() => dispatch(decrement())} />
          <View style={{ width: 10 }} />
          <Button title="Reset" onPress={() => dispatch(reset())} />
        </View>
      </View>

      <View style={{ height: 20 }} />
      <Button title="Back" onPress={onBack} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    alignItems: 'center' 
  },
  header: { 
    fontSize: 22, 
    fontWeight: '700', 
    marginBottom: 18 
  },
  section: { 
    width: '100%', 
    marginBottom: 14, 
    padding: 12, 
    borderWidth: 1, 
    borderRadius: 8, 
    borderColor: '#ddd' 
  },
  label: { 
    fontSize: 16, 
    fontWeight: '600' 
  },
  value: { 
    fontSize: 28, 
    marginVertical: 8, 
    textAlign: 'center' 
  },
  row: { 
    flexDirection: 'row', 
    justifyContent: 'center' 
  }
});

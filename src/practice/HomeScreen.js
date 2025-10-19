import React, { useContext } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { ThemeContext } from './practice/practice';

export default function HomeScreen() {
    const { state, toggle, set, reset } = useContext(ThemeContext);
    const { isDark } = state;
    console.log('state', state);
    return (
        <View
            style={[
                styles.container,
                { backgroundColor: isDark ? '#222' : '#fff' },
            ]}
        >
            <Text style={{ color: isDark ? '#fff' : '#000', fontSize: 20 }}>
                {isDark ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </Text>

            <Button title="Toggle Theme" onPress={toggle} />
            <Button title="Set Light Mode" onPress={() => set(false)} />
            <Button title="Set Dark Mode" onPress={() => set(true)} />
            <Button title="Reset" onPress={reset} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
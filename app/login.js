import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import api from '../utils/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
export default function Login() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    30
    const handleLogin = async () => {
        try {
            const res = await api.post('/auth/login', { email, password });
            await AsyncStorage.setItem('token', res.data.token);
            router.replace('/(tabs)/tasks');
        } catch (err) {
            setError('Invalid credentials');
        }
    };
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>
            <TextInput style={styles.input} placeholder='Email' value={email}
                onChangeText={setEmail} />
            <TextInput style={styles.input} placeholder='Password' value={password}
                secureTextEntry onChangeText={setPassword} />
            {error && <Text style={styles.error}>{error}</Text>}
            <Button title='Login' onPress={handleLogin} />
            <View style={{ marginTop: 10 }}>
                <Button title='Create Account' onPress={() => router.push('/register')} />
</View>
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, justifyContent: 'center' },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
    input: { borderWidth: 1, padding: 12, marginBottom: 10, borderRadius: 6 },
    error: { color: 'red', marginBottom: 10 },
});
import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import api from '../utils/api';
export default function Register() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    31
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const handleRegister = async () => {
        try {
            await api.post('/auth/signup', { email, password });
            router.replace('/login');
        } catch (e) {
            setError('Registration failed');
        }
    };
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Create Account</Text>
            <TextInput style={styles.input} placeholder='Email' value={email}
                onChangeText={setEmail} />
            <TextInput style={styles.input} placeholder='Password' secureTextEntry
                value={password} onChangeText={setPassword} />
            {error && <Text style={styles.error}>{error}</Text>}
            <Button title='Register' onPress={handleRegister} />
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20 },
    title: { fontSize: 26, marginBottom: 20, fontWeight: 'bold' },
    input: { borderWidth: 1, padding: 12, borderRadius: 6, marginBottom: 10 },
    error: { color: 'red', marginBottom: 10 },
});

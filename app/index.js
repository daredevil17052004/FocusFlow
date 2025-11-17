import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
export default function Index() {
    const router = useRouter();
    useEffect(() => {
        const check = async () => {
            const token = await AsyncStorage.getItem('token');
            if (token) router.replace('/(tabs)/tasks');
            else router.replace('/login');
        };
        check();
    }, []);
    return null;
}

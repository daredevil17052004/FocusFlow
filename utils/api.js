import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Change to your deployed backend URL
export const API_URL = 'http://10.0.2.2:3000';
const api = axios.create({ baseURL: API_URL });
api.interceptors.request.use(async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    29
    return config;
});
export default api;
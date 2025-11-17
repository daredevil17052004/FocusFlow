import { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';
import api from '../../utils/api';
export default function Ai() {
    const [tip, setTip] = useState('');
    const [tasks, setTasks] = useState([]);
    useEffect(() => {
        api.get('/tasks').then((res) => setTasks(res.data));
    }, []);
    const getTip = async () => {
        const res = await api.post('/ai/suggest', {
            tasks: tasks.map((t) =>
                t.title)
        });
        setTip(res.data.suggestion);
    };
    return (
        <View style={{ padding: 20 }}>
            <Button title='Get AI Tip' onPress={getTip} />
            <Text style={{ marginTop: 20, fontSize: 18 }}>{tip}</Text>
        </View>
    );
}

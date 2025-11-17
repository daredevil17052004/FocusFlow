import { useEffect, useState } from 'react';
import { View, TextInput, Button, FlatList, TouchableOpacity, Text } from
    'react-native';
import api from '../../utils/api';
export default function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const load = async () => {
        const res = await api.get('/tasks');
        setTasks(res.data);
    };
    useEffect(() => { load(); }, []);
    const add = async () => {
        if (!title) return;
        await api.post('/tasks', { title });
        setTitle('');
        load();
    };
    return (
        <View style={{ padding: 20 }}>
            <TextInput
                placeholder='New task'
                value={title}
                onChangeText={setTitle}
                style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
            />
            <Button title='Add Task' onPress={add} />
            <FlatList
                data={tasks}
                keyExtractor={(i) => i._id}
                renderItem={({ item }) => (
                    <View style={{
                        flexDirection: 'row', justifyContent: 'space-between',
                        paddingVertical: 10
                    }}>
                        <TouchableOpacity onPress={() => api.post(`/tasks/${item._id}/
toggle`).then(load)}>
                            <Text style={{ textDecorationLine: item.completed ? 'linethrough' : 'none' }}>
                                {item.title}
                            </Text>
                        </TouchableOpacity>
                        <Button title='Del' onPress={() => api.delete(`/tasks/${item._id}
`).then(load)} />
                    </View>
                )}
            />
        </View>
    );
}

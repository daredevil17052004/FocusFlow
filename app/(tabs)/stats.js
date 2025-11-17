import { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import api from '../../utils/api';
export default function Stats() {
    const [stats, setStats] = useState([]);
    useEffect(() => {
        api.get('/focus/stats').then((res) => setStats(res.data));
    }, []);
    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 22 }}>Weekly Focus Stats</Text>
            {stats.map((s) => (
                <Text key={s._id}>{s._id} — {(s.total / 60).toFixed(1)} mins</Text>
            ))}
        </View>

    );
}
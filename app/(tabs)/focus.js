import { useState, useRef, useEffect } from 'react';
import { View, Text, Button } from 'react-native';
import api from '../../utils/api';
export default function Focus() {
    const [seconds, setSeconds] = useState(1500);
    const [running, setRunning] = useState(false);
    const timer = useRef(null);
    useEffect(() => {
        if (running) timer.current = setInterval(() => setSeconds((s) => s - 1),
            1000);
        else clearInterval(timer.current);
        return () => clearInterval(timer.current);
    }, [running]);
    useEffect(() => {
        if (seconds === 0) {
            setRunning(false);
            api.post('/focus/session', { duration: 1500 });
            setSeconds(1500);
        }
    }, [seconds]);
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 48 }}>
                {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
            </Text>
            <Button title={running ? 'Stop' : 'Start'} onPress={() => setRunning(!
                running)} />
        </View>
    );
}
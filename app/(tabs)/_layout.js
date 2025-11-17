import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name='tasks'
        options={{
          title: 'Tasks',
tabBarIcon: ({color, size}) => <Ionicons name='list' color={color}
        size={size} />,
}}
/>
      <Tabs.Screen
        name='focus'
        options={{
          title: 'Focus',
          tabBarIcon: ({ color, size }) => <Ionicons name='timer' color={color}
            size={size} />,
        }}
      />
      <Tabs.Screen
        name='ai'
        options={{
          title: 'AI',
          tabBarIcon: ({ color, size }) => <Ionicons name='sparkles'
            color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name='stats'
        options={{
          title: 'Stats',
          tabBarIcon: ({ color, size }) => <Ionicons name='bar-chart'
            color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}

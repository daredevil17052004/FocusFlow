import { TouchableOpacity, Text, View, Button } from 'react-native';
export default function TaskItem({ item, onToggle, onDelete }) {
    return (
        <View style={{
            flexDirection: 'row', justifyContent: 'space-between',
            paddingVertical: 10
        }}>
            <TouchableOpacity onPress={onToggle}>
                <Text style={{
                    textDecorationLine: item.completed ? 'line-through' :
                        'none'
                }}>
                    {item.title}
                </Text>
            </TouchableOpacity>
            <Button title='Del' onPress={onDelete} />
        </View>
    );
}
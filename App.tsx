import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi Agenda-Santi Mora</Text>
      <Text>bienvenidos a mi agenda</Text>
      <Button title="Clases"
        onPress={() => Alert.alert('Lunes', 'Lengua-Literatura, Ingles, Quimica, Matematicas')} />
      <Button title="Actividades"
        onPress={() => Alert.alert('Mis actividades', 'Insumo1 Matematicas')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Deber de programacion', 'Copiar Materia del moodle')} />
    </View>
  );
}

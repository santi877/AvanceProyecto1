import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>UETS</Text>
      <Text>bienvenidos a cuestionario</Text>
      <Button title="Oferta académica"
        onPress={() => Alert.alert('Plata', 'Te ofrecemos 4 dolares')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Lunes-Viernes', 'Fisica')} />
      <Button title="Contacto"
        onPress={() => Alert.alert('Representante', '097432193')} />
    </View>
  );
}

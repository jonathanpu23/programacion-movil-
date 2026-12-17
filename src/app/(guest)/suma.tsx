import { Button } from '@/ui/common/button';
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

export default function EnClase() {
    const [numero1, setNumero1] = useState(0);
    const [numero2, setNumero2] = useState(0);
    const [suma, setSuma] = useState(0);

    return (
        <View className="flex-1 space-y-5 bg-blue-500 p-5">
            <Text className="text-center text-3xl font-bold text-black">SUMA DE 2 NUMEROS</Text>

            <TextInput
                className="rounded-lg border bg-white p-3"
                placeholder="Ingrese el primer número"
                keyboardType="numeric"
                value={numero1.toString()}
                onChangeText={(text) => setNumero1(Number(text))}
            />

            <TextInput
                className="rounded-lg border bg-white p-3"
                placeholder="Ingrese el segundo número"
                keyboardType="numeric"
                value={numero2.toString()}
                onChangeText={(text) => setNumero2(Number(text))}
            />

            <Button onPress={() => setSuma(numero1 + numero2)}>Calcular</Button>

            <Text className="text-center text-xl font-bold text-black">Resultado: {suma}</Text>
        </View>
    );
}

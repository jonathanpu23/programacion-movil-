import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
export default function CalculadoraArea() {
    const [base, setBase] = useState('');
    const [altura, setAltura] = useState('');
    const [area, setArea] = useState<number | null>(null);
    function calcularArea() {
        const b = Number(base);
        const h = Number(altura);
        if (base === '' || altura === '' || b <= 0 || h <= 0) {
            setArea(null);
            return;
        }
        const resultado = b * h;
        setArea(resultado);
    }
    return (
        <View
            style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                padding: 20,
                backgroundColor: '#E3F2FD',
            }}
        >
            <Text
                style={{
                    fontSize: 25,
                    fontWeight: 'bold',
                    color: '#1565C0',
                    marginBottom: 25,
                }}
            >
                ÁREA DE UN RECTÁNGULO
            </Text>

            <Text style={{ fontSize: 18, marginBottom: 10 }}>Ingrese la base:</Text>

            <TextInput
                keyboardType="decimal-pad"
                value={base}
                onChangeText={setBase}
                style={{
                    borderWidth: 1,
                    borderColor: '#1565C0',
                    backgroundColor: 'white',
                    width: '90%',
                    padding: 12,
                    borderRadius: 10,
                    marginBottom: 20,
                    textAlign: 'center',
                    fontSize: 18,
                }}
            />
            <Text style={{ fontSize: 18, marginBottom: 10 }}>Ingrese la altura:</Text>
            <TextInput
                keyboardType="decimal-pad"
                value={altura}
                onChangeText={setAltura}
                style={{
                    borderWidth: 1,
                    borderColor: '#1565C0',
                    backgroundColor: 'white',
                    width: '90%',
                    padding: 12,
                    borderRadius: 10,
                    marginBottom: 20,
                    textAlign: 'center',
                    fontSize: 18,
                }}
            />
            <Button title="Calcular área" color="#1565C0" onPress={calcularArea} />
            <Text
                style={{
                    fontSize: 22,
                    fontWeight: 'bold',
                    color: '#0D47A1',
                    marginTop: 25,
                }}
            >
                {area !== null ? `El área es: ${area}` : 'Ingrese valores válidos'}
            </Text>
        </View>
    );
}

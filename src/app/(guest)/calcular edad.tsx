import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';

export default function CalculadoraEdad() {
    const [anio, setAnio] = useState('');
    const [edad, setEdad] = useState<number | null>(null);

    function calcularEdad() {
        const anioNacimiento = Number(anio);

        if (
            anio === '' ||
            !Number.isInteger(anioNacimiento) ||
            anioNacimiento < 1900 ||
            anioNacimiento > 2026
        ) {
            setEdad(null);
            return;
        }

        const resultado = 2026 - anioNacimiento;
        setEdad(resultado);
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
                    fontSize: 26,
                    fontWeight: 'bold',
                    color: '#1565C0',
                    marginBottom: 25,
                }}
            >
                CALCULAR EDAD
            </Text>

            <Text style={{ fontSize: 18, marginBottom: 10 }}>Ingrese su año de nacimiento:</Text>

            <TextInput
                keyboardType="numeric"
                value={anio}
                onChangeText={setAnio}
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

            <Button title="Calcular edad" color="#1565C0" onPress={calcularEdad} />

            <Text
                style={{
                    fontSize: 22,
                    fontWeight: 'bold',
                    color: '#0D47A1',
                    marginTop: 25,
                }}
            >
                {edad !== null ? `Su edad es: ${edad} años` : 'Ingrese un año válido'}
            </Text>
        </View>
    );
}

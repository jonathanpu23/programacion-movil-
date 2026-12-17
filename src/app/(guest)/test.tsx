import { Screen } from '@/layout/common/screen';
import { Text } from '@/ui/common/text';

export default function Test() {
    return (
        <Screen>
            <Saludar />
        </Screen>
    );
}

function Saludar() {
    return (
        <Screen className="flex-1 items-center justify-center">
            <Text className="text-center text-3xl font-bold text-blue-500">¡HOLA COMPAÑEROS!</Text>

            <Text className="text-center text-2xl font-bold text-red-500">
                BIENVENIDOS A MI SISTEMA
            </Text>

            <Text className="text-center text-lg font-bold text-green-500">
                Es un gusto tenerlos aquí.
            </Text>
        </Screen>
    );
}

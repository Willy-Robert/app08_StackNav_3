import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Principal from './Telas/Principal';
import Tela01 from './Telas/Tela01';
import Tela02 from './Telas/Tela02';
import Tela03 from './Telas/Tela03';
import Tela04 from './Telas/Tela04';

const Stack = createNativeStackNavigator();

function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Principal">
                <Stack.Screen name="Principal" component={Principal} options={{ title: 'Mundo Felino', headerLeft: () => null }} />
                <Stack.Screen name="Tela01" component={Tela01} options={{ title: 'Gato laranja' }} />
                <Stack.Screen name="Tela02" component={Tela02} options={{ title: 'Gato preto' }} />
                <Stack.Screen name="Tela03" component={Tela03} options={{ title: 'Gato frajola' }} />
                <Stack.Screen name="Tela04" component={Tela04} options={{ title: 'Gato tricolor' }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default App;
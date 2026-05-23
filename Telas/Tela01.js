import React from 'react';
import { Button, ScrollView, Text, View, Image } from 'react-native';

function Tela01({ navigation }) {
    function voltarParaPrincipal() {
        navigation.navigate('Principal');
    }
    function proximoTema() {
        navigation.navigate('Tela02');
    }
    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#f3efe8' }} contentContainerStyle={{ padding: 20 }}>
            <View style={{ backgroundColor: '#ffffff', borderRadius: 20, padding: 18, borderWidth: 1, borderColor: '#d9d2c5', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 4 }}>
                <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#2b2b2b', textAlign: 'center', marginBottom: 14 }}>
                    Gato laranja
                </Text>

                <View style={{ alignItems: 'center', marginVertical: 10 }}>
                    <View style={{ width: 280, height: 220, borderWidth: 4, borderColor: '#8b6b4a', borderRadius: 18, overflow: 'hidden', backgroundColor: '#eee', justifyContent: 'center', alignItems: 'center' }}>
                        <Image source={require('../img/laranja.jpg')} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
                    </View>
                </View>

                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#4a3728', marginTop: 8, marginBottom: 10 }}>
                    Muito carismático e conhecido por ser cheio de energia
                </Text>

                <View style={{ marginVertical: 10 }}>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • A cor pode variar do creme ao laranja forte.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Muitos são bem comunicativos e gostam de interação.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Brincadeiras ajudam a gastar energia e evitam tédio.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Cada gato é único, então o comportamento pode variar bastante.
                    </Text>
                </View>

                <View style={{ marginVertical: 10 }}>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Caixa de areia limpa e água fresca fazem diferença no dia a dia.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Arranhadores e locais altos costumam agradar bastante.
                    </Text>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 24, marginBottom: 8 }}>
                    <View style={{ width: '42%' }}>
                        <Button
                            title="VOLTAR"
                            onPress={voltarParaPrincipal}
                            color="#0066CC"
                        />
                    </View>
                    <View style={{ width: '42%' }}>
                        <Button
                            title="PRÓXIMO"
                            onPress={proximoTema}
                            color="#0066CC"
                        />
                    </View>
                </View>
            </View>
        </ScrollView>
    );
}

export default Tela01;

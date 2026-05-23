import React from 'react';
import { Button, ScrollView, Text, View, Image } from 'react-native';

function Tela04({ navigation }) {
    function voltarParaTela03() {
        navigation.navigate('Tela03');
    }

    function voltarParaPrincipal() {
        navigation.navigate('Principal');
    }

    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#f3efe8' }} contentContainerStyle={{ padding: 20 }}>
            <View style={{ backgroundColor: '#ffffff', borderRadius: 20, padding: 18, borderWidth: 1, borderColor: '#d9d2c5', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 4, minHeight: 700, justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#2b2b2b', textAlign: 'center', marginBottom: 14 }}>
                    Gato tricolor
                </Text>

                <View style={{ alignItems: 'center', marginVertical: 20 }}>
                    <View style={{ width: 280, height: 220, borderWidth: 4, borderColor: '#8b6b4a', borderRadius: 18, overflow: 'hidden', backgroundColor: '#eee', justifyContent: 'center', alignItems: 'center' }}>
                        <Image source={require('../img/tricolor.jpg')} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
                    </View>
                </View>

                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#4a3728', marginTop: 8, marginBottom: 10 }}>
                    Mistura de cores com visual bem único
                </Text>

                <View style={{ marginVertical: 10 }}>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Mistura manchas pretas, brancas e alaranjadas.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Cada pelagem costuma ficar com desenhos bem diferentes.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • A genética influencia muito nesse padrão de cor.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • São gatos muito marcantes pelo contraste visual.
                    </Text>
                </View>

                <View style={{ marginVertical: 10 }}>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • O comportamento não depende da cor, mas do cuidado e da socialização.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Uma rotina estável ajuda qualquer gato a ficar mais seguro.
                    </Text>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 30, marginBottom: 20 }}>
                    <View style={{ width: '40%' }}>
                        <Button
                            title="VOLTAR"
                            onPress={voltarParaTela03}
                            color="#0066CC"
                        />
                    </View>
                    <View style={{ width: '40%' }}>
                        <Button
                            title="INÍCIO"
                            onPress={voltarParaPrincipal}
                            color="#0066CC"
                        />
                    </View>
                </View>
            </View>
        </ScrollView>
    );
}

export default Tela04;
import React from 'react';
import { Button, ScrollView, Text, View, Image } from 'react-native';

function Tela02({ navigation }) {
    function voltarParaTela01() {
        navigation.navigate('Tela01');
    }
    function proximoTema() {
        navigation.navigate('Tela03');
    }
    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#f3efe8' }} contentContainerStyle={{ padding: 20 }}>
            <View style={{ backgroundColor: '#ffffff', borderRadius: 20, padding: 18, borderWidth: 1, borderColor: '#d9d2c5', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 4, minHeight: 700, justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#2b2b2b', textAlign: 'center', marginBottom: 14 }}>
                    Gato preto
                </Text>

                <View style={{ alignItems: 'center', marginVertical: 20 }}>
                    <View style={{ width: 280, height: 220, borderWidth: 4, borderColor: '#8b6b4a', borderRadius: 18, overflow: 'hidden', backgroundColor: '#eee', justifyContent: 'center', alignItems: 'center' }}>
                        <Image source={require('../img/preto.jpg')} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
                    </View>
                </View>

                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#4a3728', marginTop: 8, marginBottom: 10 }}>
                    Elegante, discreto e muito carinhoso quando ganha confiança
                </Text>

                <View style={{ marginVertical: 10 }}>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • O gato preto chama atenção pela pelagem uniforme e pelo visual marcante.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Pode ser muito brincalhão, observador e apegado ao tutor.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Não existe relação entre a cor preta e azar.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Escovação e rotina ajudam a manter bem-estar e brilho da pelagem.
                    </Text>
                </View>

                <View style={{ marginVertical: 10 }}>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Boa adaptação a ambientes tranquilos e rotina estável.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Muitas vezes é um gato muito dócil, só precisa de tempo.
                    </Text>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 30, marginBottom: 20 }}>
                    <View style={{ width: '40%' }}>
                        <Button
                            title="VOLTAR"
                            onPress={voltarParaTela01}
                            color="#0066CC"
                        />
                    </View>
                    <View style={{ width: '40%' }}>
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

export default Tela02;

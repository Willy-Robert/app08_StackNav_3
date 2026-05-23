import React, { useLayoutEffect } from 'react';
import { Button, ScrollView, Text, View, Image, TouchableOpacity } from 'react-native';

function Tela03({ navigation }) {
    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <TouchableOpacity onPress={() => navigation.navigate('Principal')} style={{ paddingHorizontal: 12 }}>
                    <Text style={{ fontSize: 20 }}>←</Text>
                </TouchableOpacity>
            ),
        });
    }, [navigation]);

    function voltarParaTela02() {
        navigation.navigate('Tela02');
    }

    function voltarParaInicio() {
        navigation.navigate('Principal');
    }

    function proximoTema() {
        navigation.navigate('Tela04');
    }

    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#f3efe8' }} contentContainerStyle={{ padding: 20 }}>
            <View style={{ backgroundColor: '#ffffff', borderRadius: 20, padding: 18, borderWidth: 1, borderColor: '#d9d2c5', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 4, minHeight: 700, justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#2b2b2b', textAlign: 'center', marginBottom: 14 }}>
                    Gato frajola
                </Text>

                <View style={{ alignItems: 'center', marginVertical: 20 }}>
                    <View style={{ width: 280, height: 220, borderWidth: 4, borderColor: '#8b6b4a', borderRadius: 18, overflow: 'hidden', backgroundColor: '#eee', justifyContent: 'center', alignItems: 'center' }}>
                        <Image source={require('../img/frajola.jpg')} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
                    </View>
                </View>

                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#4a3728', marginTop: 8, marginBottom: 10 }}>
                    Preto e branco com bastante contraste
                </Text>

                <View style={{ marginVertical: 10 }}>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • A pelagem preto e branco costuma formar máscaras, luvas ou manchas bem definidas.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • O contraste facilita a criação de estilos visuais diferentes entre si.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • A personalidade varia muito, então o cuidado individual continua sendo o mais importante.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • É um padrão muito comum e fácil de reconhecer.
                    </Text>
                </View>

                <View style={{ marginVertical: 10 }}>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • O importante é o cuidado, a saúde e o ambiente onde ele vive.
                    </Text>
                    <Text style={{ fontSize: 15, color: '#3f3f3f', marginVertical: 6 }}>
                        • Uma rotina tranquila ajuda qualquer gato a se adaptar melhor.
                    </Text>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 30, marginBottom: 20 }}>
                    <View style={{ width: '40%' }}>
                        <Button
                            title="VOLTAR"
                            onPress={voltarParaTela02}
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

export default Tela03;

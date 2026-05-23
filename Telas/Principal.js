import React from 'react';
import { Button, Text, View, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function Principal() {
    const nav = useNavigation();

    return (
        <View style={{ flex: 1, backgroundColor: '#f3efe8', padding: 20 }}>
            <View style={{ flex: 1, backgroundColor: '#ffffff', borderRadius: 24, padding: 20, borderWidth: 1, borderColor: '#d9d2c5', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 4 }}>
                <View style={{ alignItems: 'center', marginBottom: 18 }}>
                    <Text style={{ fontSize: 16, color: '#1f6fb2', textTransform: 'uppercase', letterSpacing: 1.2 }}>
                        Mundo Felino
                    </Text>
                </View>

                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <View style={{ width: '100%', alignItems: 'center', marginBottom: 18 }}>
                        <View style={{ width: 300, height: 220, borderRadius: 22, backgroundColor: '#f2f2f2', borderWidth: 1, borderColor: '#ddd', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
                            <Image source={require('../img/home.jpg')} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
                        </View>
                    </View>

                    <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#2b2b2b', textAlign: 'center', marginBottom: 12 }}>
                        Pelagens e Comportamentos Felinos
                    </Text>

                    <Text style={{ fontSize: 16, color: '#4a4a4a', textAlign: 'center', lineHeight: 22, marginBottom: 24 }}>
                        Resumo direto sobre pelagens, comportamento e cuidados essenciais para diferentes tipos de gatos.
                    </Text>

                    <View style={{ width: '80%' }}>
                        <Button
                            title="Ver tipos de gatos"
                            onPress={() => nav.navigate('Tela01')}
                            color="#0066CC"
                        />
                    </View>
                </View>

                <Text style={{ fontSize: 16, color: '#4a4a4a', marginTop: 20, textAlign: 'center' }} />
            </View>
        </View>
    );
}

export default Principal;
import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { PRODUTOS } from '../data/produtos'; 

export default function VitrineScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={PRODUTOS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('Detalhes', { produto: item })}
          >
            <Text style={styles.emoji}>{item.imagem}</Text>
            <View>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.preco}>{item.preco}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
  card: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    padding: 20, 
    marginBottom: 10, 
    borderRadius: 12, 
    alignItems: 'center',
    elevation: 2 
  },
  emoji: { fontSize: 40, marginRight: 20 },
  nome: { fontSize: 18, fontWeight: 'bold' },
  preco: { fontSize: 16, color: '#2ecc71' }
});
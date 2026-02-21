import React from 'react';
import { View, Text, StyleSheet, Button, ScrollView } from 'react-native';

export default function DetalhesScreen({ route, navigation }) {
  
  const { produto } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.emoji}>{produto.imagem}</Text>
      <Text style={styles.titulo}>{produto.nome}</Text>
      <Text style={styles.preco}>{produto.preco}</Text>
      
      <View style={styles.infoContainer}>
        <Text style={styles.label}>Descrição:</Text>
        {/* Aqui a mágica acontece: ele pega a descrição real do produtos.js */}
        <Text style={styles.descricao}>{produto.descricao}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button 
          title="Voltar para Lista" 
          onPress={() => navigation.goBack()} 
          color="#2ecc71"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    alignItems: 'center', 
    padding: 20, 
    backgroundColor: '#fff' 
  },
  emoji: { fontSize: 100, marginTop: 20 },
  titulo: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginVertical: 10, 
    textAlign: 'center' 
  },
  preco: { 
    fontSize: 22, 
    color: '#2ecc71', 
    fontWeight: '600',
    marginBottom: 20 
  },
  infoContainer: { 
    backgroundColor: '#f9f9f9', 
    padding: 15, 
    borderRadius: 10, 
    width: '100%',
    marginBottom: 30 
  },
  label: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#333', 
    marginBottom: 5 
  },
  descricao: { 
    fontSize: 16, 
    color: '#666', 
    lineHeight: 24, 
    textAlign: 'justify' 
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 20
  }
});
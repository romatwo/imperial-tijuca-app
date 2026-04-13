import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert, Modal, SafeAreaView, Dimensions } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const { height } = Dimensions.get('window');

// 1. Dados dos Produtos
const CARDAPIO = [
  { id: '1', nome: 'Pão Francês Unit.', preco: 1.00, emoji: '🥖', cor: '#FFF3E0' },
  { id: '2', nome: 'Café Expresso', preco: 4.50, emoji: '☕', cor: '#EFEBE9' },
  { id: '3', nome: 'Bolo de Cenoura', preco: 5.00, emoji: '🍰', cor: '#FFF3E0' },
  { id: '4', nome: 'Pão de Queijo', preco: 3.00, emoji: '🧀', cor: '#FFFDE7' }, 
  { id: '5', nome: 'Croissant Premium', preco: 10.00, emoji: '🥐', cor: '#FBE9E7' },
];

export default function Index() {
  const [carrinho, setCarrinho] = useState<any[]>([]);
  const [modalAberto, setModalAberto] = useState(false);

  const comprar = (item: any) => {
    setCarrinho([...carrinho, item]);
  };

  const limpar = () => {
    if (carrinho.length > 0) {
      Alert.alert(
        "Limpar Cesta",
        "Deseja esvaziar todo o carrinho?",
        [
          { text: "Cancelar", style: "cancel" },
          { text: "Sim", onPress: () => setCarrinho([]) }
        ]
      );
    }
  };

  const calcularTotal = () => {
    return carrinho.reduce((soma, item) => soma + item.preco, 0).toFixed(2).replace('.', ',');
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {}
      <View style={styles.header}>
        <View style={styles.brand}>
          <MaterialIcons name="storefront" size={28} color="#FFF" />
          <Text style={styles.headerTitle} numberOfLines={1} adjustsFontSizeToFit>
            Imperial Tijuca
          </Text>
        </View>
        
        <View style={styles.headerActions}>
          {/* BOTÃO DA LIXEIRA */}
          <TouchableOpacity style={styles.trashBtn} onPress={limpar}>
            <MaterialIcons name="delete-outline" size={24} color="#FFF" />
          </TouchableOpacity>

          {/* BOTÃO DO CARRINHO */}
          <TouchableOpacity style={styles.cartBtn} onPress={() => setModalAberto(true)}>
            <MaterialIcons name="shopping-basket" size={24} color="#D35400" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{carrinho.length}</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* LISTA DE PRODUTOS */}
      <ScrollView contentContainerStyle={styles.list}>
        <Text style={styles.sectionTitle}></Text>
        
        {CARDAPIO.map((produto) => (
          <View key={produto.id} style={[styles.card, { backgroundColor: produto.cor }]}>
            <Text style={styles.emoji}>{produto.emoji}</Text>
            <View style={styles.info}>
              <Text style={styles.nome}>{produto.nome}</Text>
              <Text style={styles.preco}>R$ {produto.preco.toFixed(2).replace('.', ',')}</Text>
            </View>
            <TouchableOpacity style={styles.addBtn} onPress={() => comprar(produto)}>
              <MaterialIcons name="add-shopping-cart" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {}
      <Modal visible={modalAberto} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBody}>
            <Text style={styles.modalTitle}>Seu Carrinho</Text>
            
            <ScrollView style={styles.modalScroll}>
              {carrinho.length === 0 ? (
                <Text style={styles.emptyText}>Nenhum item adicionado ainda...</Text>
              ) : (
                carrinho.map((item, index) => (
                  <View key={index} style={styles.itemCarrinho}>
                    <Text style={styles.itemCarrinhoNome} numberOfLines={1}>
                      {item.emoji} {item.nome}
                    </Text>
                    <Text style={styles.itemCarrinhoPreco}>
                      R$ {item.preco.toFixed(2).replace('.', ',')}
                    </Text>
                  </View>
                ))
              )}
            </ScrollView>

            <View style={styles.footer}>
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total:</Text>
                <Text style={styles.totalValue}>R$ {calcularTotal()}</Text>
              </View>
              <TouchableOpacity style={styles.closeBtn} onPress={() => setModalAberto(false)}>
                <Text style={styles.closeBtnText}>VOLTAR ÀS </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { 
    backgroundColor: '#D35400', 
    paddingTop: 50, 
    paddingBottom: 20, 
    paddingHorizontal: 15, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 5
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  headerTitle: { color: '#FFF', fontSize: 30, fontWeight: 'bold', flexShrink: 1 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  trashBtn: { backgroundColor: 'rgba(255,255,255,0.2)', padding: 8, borderRadius: 12 },
  cartBtn: { backgroundColor: '#FFF', padding: 10, borderRadius: 15, flexDirection: 'row' },
  badge: { backgroundColor: '#E74C3C', position: 'absolute', top: -5, right: -5, borderRadius: 10, width: 20, height: 20, justifyContent: 'center', alignItems: 'center' },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  list: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#5D4037' },
  card: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 15, 
    borderRadius: 20, 
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1
  },
  emoji: { fontSize: 35, marginRight: 15 },
  info: { flex: 1 },
  nome: { fontSize: 18, fontWeight: 'bold', color: '#3E2723' },
  preco: { fontSize: 16, color: '#2E7D32', fontWeight: 'bold' },
  addBtn: { backgroundColor: '#D35400', padding: 12, borderRadius: 15 },
  
  // ESTILOS DO MODAL
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modalBody: { 
    backgroundColor: '#FFF', 
    borderTopLeftRadius: 30, 
    borderTopRightRadius: 30, 
    padding: 25, 
    height: height * 0.75 
  },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#3E2723' },
  modalScroll: { flex: 1 },
  itemCarrinho: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#F0F0F0' 
  },
  itemCarrinhoNome: { fontSize: 16, color: '#333', flex: 1, marginRight: 10 },
  itemCarrinhoPreco: { fontSize: 16, fontWeight: 'bold', color: '#2E7D32', minWidth: 90, textAlign: 'right' },
  emptyText: { textAlign: 'center', color: '#999', marginTop: 40 },
  footer: { borderTopWidth: 2, borderTopColor: '#F5F5F5', paddingTop: 20, paddingBottom: 10 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  totalLabel: { fontSize: 20, color: '#111111',fontWeight:'bold',textTransform:'uppercase' },
  totalValue: { fontSize: 20, fontWeight: 'bold', color: '#030303',flex:1,paddingLeft:10,},
  closeBtn: { backgroundColor: '#3E2723', padding: 16, borderRadius: 15, alignItems: 'center' },
  closeBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 }
});
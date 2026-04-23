import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Sala001() {
  const [mensaje, setMensaje] = useState('');
  const [mensajes, setMensajes] = useState([
    { id: '1', autor: 'Carlos', texto: '¡Bienvenido a Amigos en Cedritos!' },
    { id: '2', autor: 'María', texto: '¿Quién se apunta para café hoy?' },
  ]);

  const enviarMensaje = () => {
    if (mensaje.trim() === '') return;
    const nuevo = { id: Date.now().toString(), autor: 'Yo', texto: mensaje };
    setMensajes([...mensajes, nuevo]);
    setMensaje('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={120} // subimos más el panel de escritura
      >
        {/* Encabezado */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Ionicons name="chatbubbles" size={26} color="#2980b9" style={{ marginRight: 8 }} />
            <Text style={styles.title}>Amigos en Cedritos</Text>
          </View>
          <View style={styles.separator} />
        </View>

        {/* Lista de mensajes */}
        <FlatList
          data={mensajes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.message}>
              <Text style={[
                styles.author,
                item.autor === 'Carlos' && { color: '#000' }, // negro
                item.autor === 'María' && { color: 'red' }   // rojo
              ]}>
                {item.autor}:
              </Text>
              <Text style={styles.text}>{item.texto}</Text>
            </View>
          )}
          style={styles.chatArea}
        />

        {/* Campo de texto y botón enviar */}
        <View style={styles.inputArea}>
          <TextInput
            style={styles.input}
            placeholder="Escribe un mensaje..."
            value={mensaje}
            onChangeText={setMensaje}
          />
          <TouchableOpacity style={styles.sendButton} onPress={enviarMensaje}>
            <Text style={styles.sendText}>Enviar</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f6fa' },
  header: {
    marginTop: 40,
    marginHorizontal: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    elevation: 2,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2980b9' },
  separator: { height: 4, backgroundColor: '#2980b9', width: '100%' },

  chatArea: { flex: 1, padding: 16 },
  message: { flexDirection: 'row', marginBottom: 12 },
  author: { fontWeight: 'bold', marginRight: 6, fontSize: 18 },
  text: { color: '#333', fontSize: 18 },

  inputArea: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#ddd',
     marginBottom: 60
  },
  input: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 18,
  },
  sendButton: {
    backgroundColor: '#2980b9',
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 8,
    marginLeft: 8,
  },
  sendText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
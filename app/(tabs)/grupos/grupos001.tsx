import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function GrupoDetalle() {
  const [mensaje, setMensaje] = useState('');
  const [mensajes, setMensajes] = useState([
    { id: '1', autor: 'Ana', texto: 'Bienvenidos al grupo de Ajedrez Bogotá!' },
    { id: '2', autor: 'Luis', texto: '¿Quién se apunta al torneo este fin de semana?' },
  ]);

  const miembros = [
    { id: 'm1', nombre: 'Santiago Pérez', conectado: true },
    { id: 'm2', nombre: 'Camila Triana', conectado: false },
    { id: 'm3', nombre: 'Dani Campo', conectado: true },
  ];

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
        keyboardVerticalOffset={100}
      >
        {/* Encabezado */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Ionicons name="people" size={26} color="#2980b9" style={{ marginRight: 8 }} />
            <Text style={styles.title}>Ajedrez Bogotá</Text>
          </View>
          <View style={styles.separator} />
        </View>

        {/* Lista de miembros */}
        <View style={styles.membersCard}>
          <Text style={styles.membersTitle}>Miembros</Text>
          {miembros.map((m) => (
            <View key={m.id} style={styles.memberRow}>
              <View style={[styles.statusDot, { backgroundColor: m.conectado ? 'green' : 'red' }]} />
              <Text style={styles.memberName}>{m.nombre}</Text>
            </View>
          ))}
        </View>

        {/* Mini chat */}
        <FlatList
          data={mensajes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.message}>
              <Text style={styles.author}>{item.autor}:</Text>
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
    marginTop: 30,
    marginHorizontal: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    elevation: 2,
  },
  headerContent: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2980b9' },
  separator: { height: 4, backgroundColor: '#2980b9', width: '100%' },

  membersCard: {
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    elevation: 2,
  },
  membersTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8, color: '#2980b9' },
  memberRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  statusDot: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },
  memberName: { fontSize: 16, color: '#333' },

  chatArea: { flex: 1, padding: 16 },
  message: { flexDirection: 'row', marginBottom: 12 },
  author: { fontWeight: 'bold', marginRight: 6, fontSize: 18, color: '#2980b9' },
  text: { color: '#333', fontSize: 18 },

  inputArea: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#ddd',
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
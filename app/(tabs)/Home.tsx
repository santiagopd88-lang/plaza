import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Home() {
  const router = useRouter();
  const [pais, setPais] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [gustos, setGustos] = useState('');
  const [filtrar, setFiltrar] = useState(false);

  const salas = [
    { id: 'salas001', nombre: 'Amigos en Cedritos', conectados: 28, icon: { type: 'Ionicons', name: 'people' }, color: 'red', tags: ['amigos', 'cedritos'] },
    { id: '2', nombre: 'Ajedrez Bogotá', conectados: 34, icon: { type: 'MaterialCommunityIcons', name: 'chess-knight' }, color: 'green', tags: ['ajedrez', 'bogotá'] },
    { id: '3', nombre: 'Cafecito y Tertulia', conectados: 45, icon: { type: 'Ionicons', name: 'cafe' }, color: 'brown', tags: ['café', 'amistad'] },
    { id: '4', nombre: 'Cine y Televisión', conectados: 22, icon: { type: 'MaterialCommunityIcons', name: 'movie-open' }, color: 'blue', tags: ['cine', 'tv'] },
    { id: '5', nombre: 'Política y Actualidad', conectados: 30, icon: { type: 'Ionicons', name: 'chatbubbles' }, color: 'purple', tags: ['política', 'noticias'] },
  ];

  const salasFiltradas = filtrar && gustos
    ? salas.filter((s) => s.tags.some((tag) => tag.toLowerCase().includes(gustos.toLowerCase())))
    : salas;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Salas de Chat</Text>
      </View>

      <View style={styles.filterCard}>
        <Text style={styles.filterTitle}>Filtrar Salas</Text>
        <TextInput style={styles.input} placeholder="País" value={pais} onChangeText={setPais} />
        <TextInput style={styles.input} placeholder="Ciudad" value={ciudad} onChangeText={setCiudad} />
        <TextInput style={styles.input} placeholder="Tus gustos (ej: ajedrez, cine)" value={gustos} onChangeText={setGustos} />
        <TouchableOpacity style={styles.filterButton} onPress={() => setFiltrar(true)}>
          <Text style={styles.filterButtonText}>Aplicar Filtros</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.recommendedHeader}>
        <Text style={styles.recommendedTitle}>Salas recomendadas para ti</Text>
      </View>

      <View style={styles.card}>
        {salasFiltradas.map((item) => (
          <View key={item.id} style={styles.itemCard}>
            <View style={styles.itemLeft}>
              <View style={styles.iconBox}>
                {item.icon.type === 'Ionicons' ? (
                  <Ionicons name={item.icon.name} size={28} color={item.color} />
                ) : (
                  <MaterialCommunityIcons name={item.icon.name} size={28} color={item.color} />
                )}
              </View>
              <View style={styles.textBlock}>
                <Text style={styles.itemTitle} numberOfLines={1} ellipsizeMode="tail">
                  {item.nombre}
                </Text>
                <Text style={styles.itemSubtitle}>{item.conectados} conectados</Text>
              </View>
            </View>

            {/* Botón Ingresar más pequeño */}
            <TouchableOpacity
              style={styles.ingresarButton}
              onPress={() => {
                if (item.id === 'salas001') {
                  router.push('/salas/salas001');
                } else {
                  console.log(`Sala ${item.nombre} aún no implementada`);
                }
              }}
            >
              <Text style={styles.ingresarText}>Ingresar</Text>
            </TouchableOpacity>
          </View>
        ))}

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>+ Crear Sala</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f6fa' },
  header: {
    marginTop: 38,
    marginHorizontal: 12,
    backgroundColor: '#2980b9',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    elevation: 3,
  },
  title: { fontSize: 26, fontWeight: 'bold', color: '#fff' },
  filterCard: {
    backgroundColor: '#fdf3e6',
    marginHorizontal: 12,
    marginVertical: 8,
    padding: 10,
    borderRadius: 12,
    elevation: 2,
  },
  filterTitle: { fontSize: 15, fontWeight: '700', marginBottom: 6, color: '#2980b9', textAlign: 'center' },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  filterButton: {
    backgroundColor: '#2980b9',
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 6,
    alignSelf: 'center',
    paddingHorizontal: 20,
  },
  filterButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  recommendedHeader: {
    marginHorizontal: 12,
    marginBottom: 8,
    alignItems: 'center',
  },
  recommendedTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2980b9',
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginBottom: 20,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  itemCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  iconBox: {
    width: 44,
    height: 44,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  textBlock: { marginLeft: 10, flexShrink: 1 },
  itemTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  itemSubtitle: { fontSize: 14, color: '#666', marginTop: 2 },
  ingresarButton: {
    backgroundColor: '#2980b9',
    borderRadius: 6,
    paddingVertical: 4,   // 👈 más pequeño
    paddingHorizontal: 10, // 👈 más pequeño
    alignItems: 'center',
    justifyContent: 'center',
  },
  ingresarText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12, // 👈 más pequeño
  },
  button: {
    backgroundColor: '#2980b9',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
});
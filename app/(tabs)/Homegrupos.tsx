import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function GruposHome() {
  const router = useRouter();

  const grupos = [
    { id: 'grupos001', nombre: 'Grupo de Ajedrez Bogotá', miembros: 34, icon: { type: 'MaterialCommunityIcons', name: 'chess-knight' }, color: 'green' },
    { id: 'grupos002', nombre: 'Grupo de Cine y Series', miembros: 22, icon: { type: 'MaterialCommunityIcons', name: 'movie-open' }, color: 'blue' },
    { id: 'grupos003', nombre: 'Grupo de Café y Tertulia', miembros: 45, icon: { type: 'Ionicons', name: 'cafe' }, color: 'brown' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Encabezado */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Ionicons name="people-circle" size={28} color="#2980b9" style={{ marginRight: 8 }} />
          <Text style={styles.title}>Tus Grupos</Text>
        </View>
        <View style={styles.separator} />
      </View>

      {/* Lista de grupos */}
<View style={styles.card}>
  {grupos.map((item) => (
    <TouchableOpacity 
      key={item.id} 
      style={styles.itemCard} 
      onPress={() => {
        if (item.id === 'grupos001') {
          // Grupo de Ajedrez Bogotá abre grupos001.tsx
          router.push('/grupos/grupos001');
        } else {
          // Las demás aún no tienen pantalla
          console.log(`Grupo ${item.nombre} aún no implementado`);
        }
      }}
    >
      <View style={styles.itemLeft}>
        <View style={styles.iconBox}>
          {item.icon.type === 'Ionicons' ? (
            <Ionicons name={item.icon.name} size={26} color={item.color} />
          ) : (
            <MaterialCommunityIcons name={item.icon.name} size={26} color={item.color} />
          )}
        </View>
        <View style={styles.textBlock}>
          <Text style={styles.itemTitle}>{item.nombre}</Text>
          <Text style={styles.itemSubtitle}>{item.miembros} miembros</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={22} color="#999" />
    </TouchableOpacity>
  ))}

  <TouchableOpacity style={styles.button}>
    <Text style={styles.buttonText}>+ Crear Grupo</Text>
  </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f6fa' },
  header: {
    marginTop: 12,
    marginHorizontal: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    elevation: 2,
  },
  headerContent: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#2980b9' },
  separator: { height: 4, backgroundColor: '#2980b9', width: '100%' },
  card: {
    backgroundColor: '#fff',
    margin: 12,
    padding: 16,
    borderRadius: 12,
    elevation: 3,
  },
  itemCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemLeft: { flexDirection: 'row', alignItems: 'center' },
  iconBox: {
    width: 40,
    height: 40,
    backgroundColor: '#fff',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    elevation: 2,
  },
  textBlock: { marginLeft: 10 },
  itemTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  itemSubtitle: { fontSize: 14, color: '#666', marginTop: 2 },
  button: {
    backgroundColor: '#2980b9',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
});
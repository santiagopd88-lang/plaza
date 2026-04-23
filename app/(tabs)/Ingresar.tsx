import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Ingresar() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Logo arriba */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../../assets/plaza.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Tarjeta centrada más cerca del logo */}
      <View style={styles.cardContainer}>
        <View style={styles.card}>
          <Text style={styles.title}>Ingresar</Text>
          <View style={styles.separator} />

          <TextInput
            style={styles.input}
            placeholder="Correo electrónico"
            keyboardType="email-address"
          />

          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            secureTextEntry
          />

          <TouchableOpacity style={styles.button} onPress={() => router.push('/Home')}>
            <Text style={styles.buttonText}>Ingresar</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => console.log('Ir a registro')}>
            <Text style={styles.link}>¿No tienes cuenta? Regístrate</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f2f6fa',
  },
  logoContainer: {
    height: 120,              // 👈 más pequeño (antes 200)
    alignItems: 'center',
    justifyContent: 'center',
    marginTop:180,            // 👈 menos margen arriba
  },
  logo: {
    width: 600,               // 👈 logo más compacto
    height: 600,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'flex-start', // 👈 tarjeta se pega arriba
    alignItems: 'center',
    marginTop: 20,              // 👈 sube la tarjeta aún más
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    width: '90%',
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    color: '#2980b9', 
    marginBottom: 8 
  },
  separator: { 
    height: 2, 
    backgroundColor: '#2980b9', 
    marginBottom: 16, 
    alignSelf: 'center', 
    width: '50%' 
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: '#2980b9',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  buttonText: { 
    color: '#fff', 
    textAlign: 'center', 
    fontWeight: 'bold', 
    fontSize: 16 
  },
  link: { 
    color: '#2980b9', 
    textAlign: 'center', 
    marginTop: 12 
  },
});
import { useRouter } from 'expo-router';
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Home() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['left','right']}>
      {/* Parte superior con la foto */}
      <View style={styles.heroContainer}>
        <ImageBackground
          source={require('../../assets/mis_abuelos_2026.png')}
          style={styles.heroImage}
          resizeMode="cover"
        />
      </View>

      {/* Parte inferior con botones, lema y evento */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/(tabs)/Registrarse')}
        >
          <Text style={styles.buttonText}>Registrarse</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/Ingresar')}
        >
          <Text style={styles.buttonText}>Ingresar</Text>
        </TouchableOpacity>

        <View style={styles.sloganContainer}>
          <Text style={styles.slogan}>Conectar, Compartir y Disfrutar</Text>
        </View>

        <Image
          source={require('../../assets/evento.png')}
          style={styles.eventImage}
          resizeMode="contain"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f9f9f9',
  },
  heroContainer: {
    flex: 1.3, // 👈 reduje el espacio de la foto
    overflow: 'hidden',
    borderBottomLeftRadius: 100,
    borderBottomRightRadius: 100,
    marginTop:26,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  bottomContainer: {
    flex: 1, // 👈 más espacio para lo de abajo
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 0, // 👈 menos separación arriba
  },
  button: {
    backgroundColor: '#2980b9',
    paddingVertical: 14,
    borderRadius: 10,
    width: '100%',
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    fontFamily: 'Montserrat-Bold',
  },
  sloganContainer: {
    marginTop: 5,
    marginBottom: 8,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slogan: {
    fontSize: 14,
    fontFamily: 'Roboto-Regular',
    color: '#2980b9',
    textAlign: 'center',
    letterSpacing: 1,
    backgroundColor: '#fff',
    paddingVertical: 8,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  eventImage: {
    width: '100%',
    height: 130,
    borderRadius: 20,
    marginTop: 10,// 👈 menos espacio arriba
  },
});
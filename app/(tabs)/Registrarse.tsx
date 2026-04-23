import { useState } from 'react';
import { ImageBackground, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Registrarse() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');

  const handleRegistro = () => {
    alert('Registro enviado ✅');
  };

  return (
    <View style={styles.container}>
      {/* Foto arriba */}
      <View style={styles.heroContainer}>
        <ImageBackground
          source={require('../../assets/plaza.png')}
          style={styles.heroImage}
          resizeMode="cover"
        />
      </View>

      {/* Formulario debajo */}
      <View style={styles.overlay}>
        <Text style={styles.header}>Regístrate</Text>

        <TextInput
          style={styles.input}
          placeholder="Nombre"
          value={nombre}
          onChangeText={setNombre}
        />

        <TextInput
          style={styles.input}
          placeholder="Correo"
          keyboardType="email-address"
          value={correo}
          onChangeText={setCorreo}
        />

        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleRegistro}>
          <Text style={styles.buttonText}>Registrarse</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  heroContainer: {
    height: 320, // 👈 aumenté la altura de la foto (antes 220)
    overflow: 'hidden',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 20,
    justifyContent: 'flex-start',
    marginTop: -70, // acerca el formulario a la foto
  },
  header: {
    fontSize: 32,
    color: '#2980b9',
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'Montserrat-Bold',
    letterSpacing: 1,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: '#2980b9',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    fontFamily: 'Montserrat-Bold',
  },
  });
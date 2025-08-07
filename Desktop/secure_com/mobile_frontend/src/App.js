import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { selfDestruct } from './selfDestruct';

export default function App() {
  const [input, setInput] = useState('');
  const correctPassword = 'secure'; // Placeholder, should be checked via backend

  const handleLogin = () => {
    if (input !== correctPassword) {
      selfDestruct();
    } else {
      alert('Login successful!');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Secure Login</Text>
      <TextInput
        style={styles.input}
        secureTextEntry
        value={input}
        onChangeText={setInput}
        placeholder="Enter password"
      />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    width: 200,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
});

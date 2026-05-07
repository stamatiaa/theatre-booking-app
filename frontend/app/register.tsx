import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { router } from "expo-router";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:5001/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      if (response.ok) {
        Alert.alert("Success", "Account created successfully!");
        router.push("/login");
      } else {
        Alert.alert("Error", "Registration failed");
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Server error");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🎭 TheatreFlix</Text>
      <Text style={styles.subtitle}>Create your account</Text>

      <View style={styles.card}>
        <Text style={styles.title}>Register</Text>

        <TextInput
          placeholder="Name"
          placeholderTextColor="#aaa"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Email"
          placeholderTextColor="#aaa"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#aaa"
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.linkText}>Already have an account? Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0b0b",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logo: {
    color: "#e50914",
    fontSize: 42,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    color: "#ddd",
    fontSize: 16,
    marginBottom: 35,
  },
  card: {
    width: "100%",
    maxWidth: 430,
    backgroundColor: "#1f1f1f",
    padding: 30,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#555",
  },
  title: {
    color: "white",
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 28,
  },
  input: {
    backgroundColor: "#4a4f45",
    color: "white",
    padding: 17,
    borderRadius: 12,
    marginBottom: 18,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#ff3b1f",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  linkText: {
    color: "#ddd",
    textAlign: "center",
    marginTop: 20,
    fontSize: 15,
  },
});
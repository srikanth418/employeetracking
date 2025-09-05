import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginScreen({ navigation, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email && password) {
      onLogin(); // this switches to Drawer (App.js sets isLoggedIn = true)
    } else {
      onLogin(); //
     // alert("Please enter email and password");
    }
  };

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Welcome</Text>
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          value={password}
          secureTextEntry
          onChangeText={setPassword}
          style={styles.input}
        />

        {/* ✅ navigation.navigate works now */}
        <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
          <Text style={{ color: "white" }}>Signup here</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.btn} onPress={handleLogin}>
        <Text style={{ textAlign: "center", fontSize: 24 }}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "purple" },
  title: { fontSize: 24, textAlign: "center", marginBottom: 20, color: "white" },
  input: {
    borderWidth: 1,
    borderRadius: 15,
    padding: 10,
    height: 50,
    marginBottom: 10,
    backgroundColor: "white"
  },
  btn: {
    width: 100,
    backgroundColor: "red",
    padding: 10,
    alignSelf: "flex-end",
    borderRadius: 10,
    marginBottom: 10
  }
});

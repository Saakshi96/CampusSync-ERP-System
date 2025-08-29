// app/src/auth/login.js

import GoogleAuthentication from "@components/GoogleLogin/GoogleLogin";
import Layout from "@components/Layouts/Layout";
import { router } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import { setAuthToken } from "../../Actions/Controllers/TokenController";
import { SystemAlert } from "../../Constants/SystemAlert";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      SystemAlert("🔐 Login Required","Please enter both email and password");
      return;
    }
    SystemAlert(`Email: ${email}\nPassword: ${password}`);
    setAuthToken('a.b.c')
    router.push('/')
  };

  const handleGoogleLogin = (code) => {
    console.error(code);
  };

  return (
    <Layout title="Login">
      <View style={styles.container}>
        <Text style={styles.title}>Login</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter Email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Button title="Login" onPress={handleLogin} />
        <GoogleAuthentication onSuccess={handleGoogleLogin} />
      </View>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 10,
    fontSize: 16,
  },
});

export default Login;

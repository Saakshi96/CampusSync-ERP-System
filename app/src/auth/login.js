// // app/src/auth/login.js

// import { Platform, Text, View } from 'react-native';
// import QRCode from "react-native-qrcode-svg";
// import { loginStyle as style } from './loginStyle.js';
// const Login = () => {  
//   if (Platform.OS === "android" || Platform.OS === "ios") {
//   return (
//     <View>
//       <Text style={[style.title , style.name]} >Login</Text>
//     </View>
//   )}
//   else{
//   return(
//         <View>
//          <QRCode
//         value="https://your-website-or-text.com"
//         size={200}
//         color="black"
//         backgroundColor="white"
//       />
//       </View>
//   )
//   }
// }

// export default Login

import { setAuthToken } from "@actions/Controllers/TokenController";
import Layout from "@components/Layouts/Layout";
import { ROUTES } from "@constants/routes";
import { SystemAlert } from "@constants/SystemAlert";
import { router } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      SystemAlert("Error", "Please enter both email and password");
      return;
    }
    // Replace with your actual login logic
    setAuthToken("a.b.c");
    router.push(ROUTES.HOME)
    SystemAlert("Login", `Email: ${email}\nPassword: ${password}`);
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


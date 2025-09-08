import { setAuthToken } from "@actions/Controllers/TokenController";
import Layout from "@components/Layouts/Layout";
import { Ionicons } from "@expo/vector-icons";
import { setVerified } from "@redux/slices/authSlice";
import { router } from "expo-router";
import { useState } from "react";
import {
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch } from "react-redux";
import { loginAPI } from "../../Actions/Controllers/verificationController";
import GoogleAuthentication from "../../Components/GoogleLogin/GoogleLogin";
import { SystemAlert } from "../../Constants/SystemAlert";
import { ROUTES } from "../../Constants/routes";

import LoderWrapper from "../../Components/Loaders/LoaderWrapper";
import { setUserProfile } from "../../redux/slices/userSlice";
export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading , setLoading] = useState(false)
  const [status, setStatus] = useState(null)
  const dispatch = useDispatch();
  const handleGoogleLogin = (code) => {
    handleLogin({ code, isGoogle: true });
  };

  const handleLogin = async ({ code = null, isGoogle = false } = {}) => {
    setLoading(true)
    try {
      if (!isGoogle && (!email || !password)) {
        SystemAlert(
          "🔐 Login Required",
          "Please enter both email and password"
        );
        return;
      }

      const res = await loginAPI({
        email: email || null,
        password: password || null,
        isGoogleLogin: isGoogle,
        googleCode: code,
        platform:Platform.OS
      });
      setStatus(res.status)
      if (res.data.success) {
        setAuthToken(res.data.token);
            dispatch(setUserProfile(res.data?.user))

        dispatch(setVerified(true));
        router.replace(ROUTES.HOME);
      } else {
        SystemAlert("🔐 Login Failed", res.data.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      SystemAlert("🚨 Error", "Something went wrong, please try again later");
    }
    finally{
      setLoading(false)
    }
  };

  return (
    <Layout title="Login">
      <LoderWrapper loading={isLoading} status={status}>
        <View style={styles.container}>
          <StatusBar barStyle="dark-content" backgroundColor="#f8f9ff" />

          <View style={styles.card}>
            <View style={styles.iconWrapper}>
              <Ionicons name="lock-closed" size={40} color="#3B82F6" />
            </View>

            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Sign in to your account</Text>

            <Text style={styles.label}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="mail-outline" size={20} color="#999" />
              <TextInput
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color="#999" />
              <TextInput
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                style={styles.input}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={20}
                  color="#999"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => router.push(ROUTES.FORGET)}>
              <Text style={styles.forgotPassword}>Forgot your password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.signInButton,
                email && password && styles.signInActiveButton,
              ]}
              onPress={handleLogin}
            >
              <Text style={styles.signInText}>Sign In</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={styles.line} />
              <Text style={styles.orText}>OR</Text>
              <View style={styles.line} />
            </View>
            <View style={styles.otherlogin}>
              <GoogleAuthentication onSuccess={handleGoogleLogin} />

              {Platform.OS == "web" && (
                <TouchableOpacity style={styles.deviceButton}>
                  <Ionicons name="qr-code-outline" size={20} color="#3B82F6" />
                  <Text style={styles.deviceText}>Login with Device</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </LoderWrapper>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    maxWidth: 500,
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  iconWrapper: {
    alignSelf: "center",
    marginBottom: 20,
    backgroundColor: "#E6EEFF",
    padding: 15,
    borderRadius: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#6B7280",
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
    marginTop: 10,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 10,
    backgroundColor: "#F9FAFB",
    marginBottom: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    fontSize: 15,
    color: "#111827",
    outlineStyle: "none",
  },
  forgetBox: {
    // display:"flex",
    // flexDirection:"row",
    // justifyContent:'end'
  },
  forgotPassword: {
    color: "#3B82F6",
    fontSize: 14,
    textAlign: "right",
    marginBottom: 20,
  },
  signInButton: {
    backgroundColor: "#6B7280",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  signInActiveButton: {
    backgroundColor: "#3B82F6",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  signInText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E7EB",
  },
  orText: {
    marginHorizontal: 8,
    color: "#6B7280",
    fontSize: 14,
  },
  deviceButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#BFDBFE",
    backgroundColor: "#EFF6FF",
    borderRadius: 12,
    paddingVertical: 12,
    flex: 1,
  },
  deviceText: {
    color: "#3B82F6",
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 6,
  },
  otherlogin: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    gap: 20,
  },
});

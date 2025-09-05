import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  updateUserAPI,
  verifyTokenAPI,
} from "../../../Actions/Controllers/verificationController";
import LoaderWrapper from "../../../Components/Loaders/LoaderWrapper";
import { sessionExpiredAlert } from "../../../Constants/Alerts";
import { ROUTES } from "../../../Constants/routes";
import { SystemAlert } from "../../../Constants/SystemAlert";

const ResetPasswordScreen = ({ navigation, route }) => {
  const { token } = useLocalSearchParams();
  const [username, setUserName] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!token) return;

    const verifyToken = async () => {
      const res = await verifyTokenAPI({ token });
      if (res.status == 200) {
        setUserName(res.data?.user);
      } else {
        sessionExpiredAlert();
      }
    };

    verifyToken();
  }, [token]);

  const handleResetPassword = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const res = await updateUserAPI({
        token,
        newPassword,
      });
      if (res.status == 200) {
        SystemAlert("Updated", "Password Updated Succesfully ", [
          {
            text: "ok",
            onPress: () => {
              router.replace(ROUTES.LOGIN);
            },
          },
        ]);
      }
    } catch (error) {
      SystemAlert("Error", "Something went wrong. Please try again.");
    }
    finally{
      setIsLoading(false);
    }
  };

  const validateForm = () => {
    if (newPassword.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters long");
      return false;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return false;
    }

    return true;
  };

  const getPasswordStrength = (password) => {
    if (password.length < 6) return { strength: "Weak", color: "#ef4444" };
    if (password.length < 8) return { strength: "Fair", color: "#f59e0b" };
    if (
      password.length >= 8 &&
      /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)
    ) {
      return { strength: "Strong", color: "#10b981" };
    }
    return { strength: "Good", color: "#3b82f6" };
  };

  const passwordStrength = getPasswordStrength(newPassword);
  const isValidForm =
    newPassword.length >= 6 && newPassword === confirmPassword;

  return (
    <LoaderWrapper loading={isLoading}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#f8f9ff" />
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.content}>
              {/* Icon */}
              <View style={styles.iconContainer}>
                <Ionicons name="lock-closed" size={32} color="#4285f4" />
              </View>

              {/* Header */}
              <Text style={styles.title}>Reset Password</Text>
              <Text style={styles.subtitle}>
                Hi <Text style={styles.username}>{username}</Text>, create a new
                secure password for your account
              </Text>

              {/* New Password Input */}
              <View style={styles.formGroup}>
                <Text style={styles.label}>New Password</Text>
                <View style={styles.inputContainer}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color="#9ca3af"
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter new password"
                    placeholderTextColor="#9ca3af"
                    value={newPassword}
                    onChangeText={setNewPassword}
                    secureTextEntry={!showNewPassword}
                    autoComplete="new-password"
                    autoCorrect={false}
                  />
                  <TouchableOpacity
                    onPress={() => setShowNewPassword(!showNewPassword)}
                    style={styles.eyeIcon}
                  >
                    <Ionicons
                      name={showNewPassword ? "eye" : "eye-off"}
                      size={20}
                      color="#9ca3af"
                    />
                  </TouchableOpacity>
                </View>

                {/* Password Strength Indicator */}
                {newPassword.length > 0 && (
                  <View style={styles.strengthContainer}>
                    <View style={styles.strengthBar}>
                      <View
                        style={[
                          styles.strengthFill,
                          {
                            width: `${Math.min(
                              (newPassword.length / 12) * 100,
                              100
                            )}%`,
                            backgroundColor: passwordStrength.color,
                          },
                        ]}
                      />
                    </View>
                    <Text
                      style={[
                        styles.strengthText,
                        { color: passwordStrength.color },
                      ]}
                    >
                      {passwordStrength.strength}
                    </Text>
                  </View>
                )}
              </View>

              {/* Confirm Password Input */}
              <View style={styles.formGroup}>
                <Text style={styles.label}>Confirm Password</Text>
                <View style={styles.inputContainer}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color="#9ca3af"
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Confirm new password"
                    placeholderTextColor="#9ca3af"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry={!showConfirmPassword}
                    autoComplete="new-password"
                    autoCorrect={false}
                  />
                  <TouchableOpacity
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={styles.eyeIcon}
                  >
                    <Ionicons
                      name={showConfirmPassword ? "eye" : "eye-off"}
                      size={20}
                      color="#9ca3af"
                    />
                  </TouchableOpacity>
                </View>

                {/* Password Match Indicator */}
                {confirmPassword.length > 0 && (
                  <View style={styles.matchContainer}>
                    <Ionicons
                      name={
                        newPassword === confirmPassword
                          ? "checkmark-circle"
                          : "close-circle"
                      }
                      size={16}
                      color={
                        newPassword === confirmPassword ? "#10b981" : "#ef4444"
                      }
                    />
                    <Text
                      style={[
                        styles.matchText,
                        {
                          color:
                            newPassword === confirmPassword
                              ? "#10b981"
                              : "#ef4444",
                        },
                      ]}
                    >
                      {newPassword === confirmPassword
                        ? "Passwords match"
                        : "Passwords don't match"}
                    </Text>
                  </View>
                )}
              </View>

              {/* Password Requirements */}
              <View style={styles.requirementsContainer}>
                <Text style={styles.requirementsTitle}>
                  Password requirements:
                </Text>
                <View style={styles.requirement}>
                  <Ionicons
                    name={
                      newPassword.length >= 6
                        ? "checkmark-circle"
                        : "ellipse-outline"
                    }
                    size={16}
                    color={newPassword.length >= 6 ? "#10b981" : "#9ca3af"}
                  />
                  <Text
                    style={[
                      styles.requirementText,
                      {
                        color: newPassword.length >= 6 ? "#10b981" : "#6b7280",
                      },
                    ]}
                  >
                    At least 6 characters
                  </Text>
                </View>
                <View style={styles.requirement}>
                  <Ionicons
                    name={
                      /(?=.*[a-z])(?=.*[A-Z])/.test(newPassword)
                        ? "checkmark-circle"
                        : "ellipse-outline"
                    }
                    size={16}
                    color={
                      /(?=.*[a-z])(?=.*[A-Z])/.test(newPassword)
                        ? "#10b981"
                        : "#9ca3af"
                    }
                  />
                  <Text
                    style={[
                      styles.requirementText,
                      {
                        color: /(?=.*[a-z])(?=.*[A-Z])/.test(newPassword)
                          ? "#10b981"
                          : "#6b7280",
                      },
                    ]}
                  >
                    Upper and lowercase letters
                  </Text>
                </View>
                <View style={styles.requirement}>
                  <Ionicons
                    name={
                      /(?=.*\d)/.test(newPassword)
                        ? "checkmark-circle"
                        : "ellipse-outline"
                    }
                    size={16}
                    color={/(?=.*\d)/.test(newPassword) ? "#10b981" : "#9ca3af"}
                  />
                  <Text
                    style={[
                      styles.requirementText,
                      {
                        color: /(?=.*\d)/.test(newPassword)
                          ? "#10b981"
                          : "#6b7280",
                      },
                    ]}
                  >
                    At least one number
                  </Text>
                </View>
              </View>

              {/* Reset Password Button */}
              <TouchableOpacity
                style={[
                  styles.button,
                  (!isValidForm || isLoading) && styles.buttonDisabled,
                ]}
                onPress={handleResetPassword}
                disabled={!isValidForm || isLoading}
              >
                <Text style={styles.buttonText}>
                  {isLoading ? "Updating Password..." : "Reset Password"}
                </Text>
              </TouchableOpacity>

              {/* Divider */}
              <View style={styles.dividerContainer}>
                <View style={styles.divider} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.divider} />
              </View>

              {/* Back to Login */}
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.replace(ROUTES.LOGIN)}
              >
                <Ionicons
                  name="arrow-back"
                  size={16}
                  color="#4285f4"
                  style={styles.backIcon}
                />
                <Text style={styles.backButtonText}>Back to Sign In</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LoaderWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9ff",
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingVertical: 24,
    maxWidth: 400,
    alignSelf: "center",
    width: "100%",
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#e8f0fe",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 32,
    shadowColor: "#4285f4",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    color: "#1f2937",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 24,
    paddingHorizontal: 16,
  },
  username: {
    fontWeight: "600",
    color: "#4285f4",
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 8,
  },
  inputContainer: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  inputIcon: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  textInput: {
    flex: 1,
    outlineStyle: "none",
    paddingVertical: 16,
    paddingRight: 8,
    fontSize: 16,
    color: "#1f2937",
  },
  eyeIcon: {
    paddingRight: 16,
    paddingLeft: 8,
  },
  strengthContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    backgroundColor: "#e5e7eb",
    borderRadius: 2,
    marginRight: 12,
  },
  strengthFill: {
    height: "100%",
    borderRadius: 2,
  },
  strengthText: {
    fontSize: 12,
    fontWeight: "500",
  },
  matchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  matchText: {
    fontSize: 12,
    marginLeft: 6,
    fontWeight: "500",
  },
  requirementsContainer: {
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  requirementsTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 12,
  },
  requirement: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  requirementText: {
    fontSize: 12,
    marginLeft: 8,
    lineHeight: 16,
  },
  button: {
    backgroundColor: "#6b7db3",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#6b7db3",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonDisabled: {
    backgroundColor: "#d1d5db",
    shadowOpacity: 0.1,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#e5e7eb",
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    color: "#9ca3af",
    fontWeight: "500",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: "transparent",
  },
  backIcon: {
    marginRight: 8,
  },
  backButtonText: {
    color: "#4285f4",
    fontSize: 16,
    fontWeight: "500",
  },
});

export default ResetPasswordScreen;

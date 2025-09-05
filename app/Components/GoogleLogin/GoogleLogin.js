// components/GoogleAuthentication.tsx
import { SystemAlert } from "@constants/SystemAlert";
import {
  NEXT_PUBLIC_GOOGLE_IOS_CLIENT_ID,
  NEXT_PUBLIC_GOOGLE_WEB_CLIENT_ID,
} from "@env";
import { Ionicons } from "@expo/vector-icons";
import { useGoogleAuth } from "@hooks/useGoogleAuth";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { useEffect } from "react";
import { Platform, StyleSheet, TouchableOpacity } from "react-native";

const GoogleAuthentication = ({ onSuccess }) => {
  let onGoogleLoginWeb ;
  if (Platform.OS === "web") {
    onGoogleLoginWeb = useGoogleAuth({ onSuccess });
  }

  useEffect(() => {
    if (Platform.OS !== "web") {
      GoogleSignin.configure({
        webClientId: NEXT_PUBLIC_GOOGLE_WEB_CLIENT_ID,
        iosClientId: NEXT_PUBLIC_GOOGLE_IOS_CLIENT_ID,
        offlineAccess: true,
        forceCodeForRefreshToken: true,
      });
    }
  }, []);

  const signInNative = async () => {
    try {
      await GoogleSignin.signOut();
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      console.log("✅ Native Google User:", userInfo);
      onSuccess(userInfo.data?.serverAuthCode);
    } catch (error) {
      SystemAlert("Google SignIn Error", "Use Manula Sign in ");
      console.error("❌ Native Google SignIn Error:", error);
    }
  };


    return (
            <TouchableOpacity style={styles.signInActiveButton} onPress={()=> Platform.OS === "web"? onGoogleLoginWeb() :signInNative() }>
                <Ionicons
                name="logo-google" 

                size={20}
                color={"white"}
                />
                {/* <Text style={styles.signInText}>Sign In With Google</Text> */}
              </TouchableOpacity>
    );
  


};
const styles = StyleSheet.create({
    signInActiveButton:{
    backgroundColor: "#3B82F6",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    flex:1
    
  },
    signInText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
})
export default GoogleAuthentication;

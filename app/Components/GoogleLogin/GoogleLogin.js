// components/GoogleAuthentication.tsx
import { SystemAlert } from "@constants/SystemAlert";
import {
    NEXT_PUBLIC_GOOGLE_IOS_CLIENT_ID,
    NEXT_PUBLIC_GOOGLE_WEB_CLIENT_ID
} from "@env";
import { useGoogleAuth } from "@hooks/useGoogleAuth";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { useEffect } from "react";
import { Button, Platform, View } from "react-native";

const GoogleAuthentication = ({onSuccess}) => {
    let onGoogleLoginWeb;
  if(Platform.OS ==="web"){
    onGoogleLoginWeb = useGoogleAuth({onSuccess});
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
      onSuccess(userInfo.data?.serverAuthCode)

    } catch (error) {
        SystemAlert("Google SignIn Error" ,"Use Manula Sign in ")
      console.error("❌ Native Google SignIn Error:", error);
    }
  };

  if (Platform.OS === "web") {
    return (
       <View>
          <Button title="Google Sign In (Web)" onPress={onGoogleLoginWeb} />
        </View>
    );
  }

  return (

        <View>
        <Button title="Google Sign In (Native)" onPress={signInNative} />
        </View>
 

  );
};

export default GoogleAuthentication;

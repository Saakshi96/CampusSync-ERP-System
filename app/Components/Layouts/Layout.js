import { NEXT_PUBLIC_GOOGLE_WEB_CLIENT_ID } from "@env";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { useEffect } from "react";
import { Platform } from "react-native";

const Layout = ({ children, title = "My App" }) => {
  useEffect(() => {
    if (Platform.OS === "web") {
      document.title = "CampusSync | " + title;
    }
  }, [title]);

  if (Platform.OS === "web") {
    return (
      <GoogleOAuthProvider clientId={NEXT_PUBLIC_GOOGLE_WEB_CLIENT_ID}>
        {children}
      </GoogleOAuthProvider>
    );
  }

  return <>{children}</>;
};

export default Layout;

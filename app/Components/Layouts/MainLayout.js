// app/Layouts/MainLayout.js
import { checkTokens } from "@actions/Controllers/TokenController";
import LoaderWrapper from "@components/Loaders/LoaderWrapper";
import { ROUTES } from '@constants/routes';
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Platform } from "react-native";
const MainLayout = ({ children, title = "My App" }) => {
  const [checking, setChecking] = useState(true); 

  useEffect(() => {
    const verifyTokens = async () => {
      const hasTokens = await checkTokens();
      if (!hasTokens) {
          router.replace(ROUTES.LOGIN); 
      } else {
        setChecking(false); 
      }
    };
    verifyTokens();
    if (Platform.OS === "web") {
      document.title = "CampusSync | " + title;
    }
  }, [title]);


  return <LoaderWrapper loading={checking}>{children}</LoaderWrapper>;
};

export default MainLayout;

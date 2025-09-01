import { removeToken } from "@actions/Controllers/TokenController";
import { ROUTES } from "@constants/routes";
import { router } from "expo-router";
import { SystemAlert } from "./SystemAlert";

  export const showNonternetAlert = () => {
    SystemAlert(
      "⚠️ Network Error ",
      "Please check your internet connection and try again.",
      [
        {
          text: "ok",
          onPress:()=>{
            
          }
        },
      ]
    );
  };

  export const sessionExpiredAlert = () => {
    SystemAlert(
      "🔐 Session Expired",
      "Your session has expired. Please log in again.",
      [
        {
          text: "Login",
          onPress: () => {
            removeToken();
            router.replace(ROUTES.LOGIN);
          },
        },
      ]
    );
  };

    export const serverError = () => {
    SystemAlert(
      "⚠️ Server Error",
      "Something went wrong. Please try again later.",
      [
        {
          text: "Ok",
          onPress: () => {},
        },
      ]
    );
  };
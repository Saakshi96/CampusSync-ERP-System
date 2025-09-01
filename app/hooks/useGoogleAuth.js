// hooks/useGoogleAuth.ts
import { useGoogleLogin } from "@react-oauth/google";

export const useGoogleAuth = ({onSuccess}) => {
  const login = useGoogleLogin({
    flow: "auth-code",
    onSuccess: async (codeResponse) => {
      onSuccess(codeResponse.code)
    },
    onError: () => console.error("❌ Google login failed"),
  });

  return login;
};

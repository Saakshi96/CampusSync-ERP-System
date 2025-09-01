// app/_layout.js
import { NetworkProvider } from "@hooks/network/NetworkProvider";
import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { store } from "./redux/store";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <NetworkProvider>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen
         
            name="src/auth/login"
            options={{ headerShown: false, title: "Login" }}
          />
          <Stack.Screen
            name="src/screens/TeacherScreen"
            options={{ headerShown: false, title: "Teacher Portal" }}
          />
          <Stack.Screen
            name="src/screens/StudentScreen"
            options={{ headerShown: false, title: "Student Portal" }}
          />
          <Stack.Screen
            name="src/dashboard"
            options={{ headerShown: false, title: "Student Portal" , animation: "none",  }}
          />
        </Stack>
      </NetworkProvider>
    </Provider>
  );
}

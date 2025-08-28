// app/_layout.js
import { NetworkProvider } from "@hooks/network/NetworkProvider";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <NetworkProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="src/auth/login" options={{ headerShown: false, title: "Login" }} />
        <Stack.Screen name="src/screens/TeacherScreen" options={{ headerShown: false, title: "Teacher Portal" }} />
        <Stack.Screen name="src/screens/StudentScreen" options={{ headerShown: false , title: "Student Portal" }} />
      </Stack>
    </NetworkProvider>

  );
}
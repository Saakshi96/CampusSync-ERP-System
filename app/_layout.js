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
            name="/auth/login"
            options={{ headerShown: false, title: "Login" }}
          />
          <Stack.Screen
            name="src/auth/logout"
            options={{ headerShown: false, title: "Logout" }}
          />

          <Stack.Screen
            name="src/auth/forget"
            options={{ headerShown: false, title: "Forget Password" }}
          />
          <Stack.Screen
            name="src/auth/reset/[token]"
            options={{ headerShown: false, title: "reset Password" }}
          />

          {/* ADMIN */}

          <Stack.Screen
            name="src/admin/dashboard"
            options={{ headerShown: false, title: "Dashboard" }}
          />

           <Stack.Screen
            name="src/admin/department/index"
            options={{ headerShown: false, title: "Department" }}
          />
          <Stack.Screen
            name="src/admin/department/[dept_id]"
            options={{ headerShown: false, title: "Department details" }}
          />
          <Stack.Screen
            name="src/admin/department/new"
            options={{ headerShown: false, title: "Add Department" }}
          />

          <Stack.Screen
            name="src/admin/faculty/index"
            options={{ headerShown: false, title: "Faculty" }}
          />
          <Stack.Screen
            name="src/admin/faculty/[faculty_id]"
            options={{ headerShown: false, title: "Faculty Details" }}
          />
          <Stack.Screen
            name="src/admin/faculty/new"
            options={{ headerShown: false, title: "Add Faculty" }}
          />
          

          <Stack.Screen
            name="src/admin/scheme/index"
            options={{ headerShown: false, title: "Scheme" }}
          />
          <Stack.Screen
            name="src/admin/scheme/[scheme_id]"
            options={{ headerShown: false, title: "Scheme Details" }}
          />
          <Stack.Screen
            name="src/admin/scheme/create"
            options={{ headerShown: false, title: "Add Scheme" }}
          />

          <Stack.Screen
            name="src/admin/student/index"
            options={{ headerShown: false, title: "Student" }}
          />
          <Stack.Screen
            name="src/admin/student/[student_id]"
            options={{ headerShown: false, title: "Student Details" }}
          />
          <Stack.Screen
            name="src/admin/student/create"
            options={{ headerShown: false, title: "Add Student" }}
          />

          <Stack.Screen
            name="src/admin/room/index"
            options={{ headerShown: false, title: "Rooms" }}
          />
          <Stack.Screen
            name="src/admin/room/[room_id]"
            options={{ headerShown: false, title: "Room Details" }}
          />
          <Stack.Screen
            name="src/admin/room/add"
            options={{ headerShown: false, title: "Add Room" }}
          />



          {/* STUDENT */}
          <Stack.Screen
            name="src/student/dashboard"
            options={{ headerShown: false, title: "Dashboard" }}
          />

          <Stack.Screen
            name="src/verification/device"
            options={{ headerShown: false, title: "Verify Device" }}
          />
          <Stack.Screen
            name="src/student/attendence/index"
            options={{ headerShown: false, title: "Attendence Data" }}
          />          
          <Stack.Screen
            name="src/student/attendence/[lecture_id]"
            options={{ headerShown: false, title: "Mark Attendence" }}
          />



          {/* FACULTY */}
          <Stack.Screen
            name="src/faculty/dashboard"
            options={{ headerShown: false, title: "Dashboard" }}
          />



          <Stack.Screen
            name="src/faculty/faculty/index"
            options={{ headerShown: false, title: "Faculty" }}
          />
          <Stack.Screen
            name="src/faculty/faculty/[faculty_id]"
            options={{ headerShown: false, title: "Faculty Details" }}
            />


          <Stack.Screen
            name="src/faculty/student/index"
            options={{ headerShown: false, title: "Student" }}
          />
          <Stack.Screen
            name="src/faculty/student/[student_id]"
            options={{ headerShown: false, title: "Student Details" }}
            />

          <Stack.Screen
            name="src/faculty/attendence/index"
            options={{ headerShown: false, title: "Attendence Data" }}
          />          
          <Stack.Screen
            name="src/faculty/attendence/[lecture_id]"
            options={{ headerShown: false, title: "Mark Attendence" }}
          />


          <Stack.Screen
            name="src/screens/TeacherScreen"
            options={{ headerShown: false, title: "Teacher Portal" }}
          />
          <Stack.Screen
            name="src/screens/StudentScreen"
            options={{ headerShown: false, title: "Student Portal" }}
          />
          {/* <Stack.Screen
            name="src/dashboard"
            options={{
              headerShown: false,
              title: "Student Portal",
              animation: "none",
            }}
          /> */}
        </Stack>
      </NetworkProvider>
    </Provider>
  );
}

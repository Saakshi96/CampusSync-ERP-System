// app/src/auth/loginStyle.js
import { StyleSheet } from "react-native";
export const loginStyle = StyleSheet.create({
  main: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    justifyContent: "center",
    backgroundColor: "#fff",
    maxWidth: 400,      // number, not "400px"
    width: "100%",
    // height: "auto",  // remove, not valid in RN
    paddingVertical: 50,
    paddingHorizontal: 20,
    borderRadius:20,

      shadowColor: "#000",
  shadowOffset: { width: 4, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 6,

  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 10,
    fontSize: 16,
  },
  google_login: {
    marginTop: 20,
  },
});


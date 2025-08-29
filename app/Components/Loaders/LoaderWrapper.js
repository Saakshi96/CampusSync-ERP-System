// LoaderWrapper.js
import { ROUTES } from "@constants/routes";
import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

const LoaderWrapper = ({ loading, children , ststus }) => {
  useEffect(()=>{
    if(ststus == 404)
    {
      router.push(ROUTES.LOGIN)
    }
  })
  return (
    <>
     
      {loading ? (
        <View style={styles.loaderWrapper}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
        
      ) :  children}
    </>
  );
};

const styles = StyleSheet.create({
  loaderWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(37, 37, 37, 0.6)", // #25252590
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
});

export default LoaderWrapper;

// app/Layouts/MainLayout.js
import { checkTokens } from "@actions/Controllers/TokenController";
import { verifyAuth } from "@actions/Controllers/verificationController";
import LoaderWrapper from "@components/Loaders/LoaderWrapper";
import { ROUTES } from "@constants/routes";
import { SystemAlert } from "@constants/SystemAlert";
import { useNetwork } from "@hooks/network/NetworkProvider";
import { setVerified } from "@redux/slices/authSlice";
import { router } from "expo-router";
import { useEffect } from "react";
import { Platform } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { removeToken } from "../../Actions/Controllers/TokenController";
const MainLayout = ({ children, title = "My App" }) => {
  const isUserVerified = useSelector((state) => state.auth.isVerified);
  const { isConnected } = useNetwork();
  const dispatch = useDispatch();
  useEffect(() => {
  const verifyTokens = async () => {
    const hasTokens = await checkTokens();
    if (!hasTokens) {
      dispatch(setVerified(false));
      router.replace(ROUTES.LOGIN);
    } else {
      const res = await verifyAuth()
      if(res.status ==200)
        dispatch(setVerified(res.data?.isVerified));
      else{
        SystemAlert("🔐 Session Expired" , "Your session has expired. Please log in again." , ()=>{
          removeToken()
          router.replace(ROUTES.LOGIN)
        })
      }      
    }
  };

  if (isConnected && !isUserVerified) {
    verifyTokens();
  }


  if (Platform.OS === "web") {
    const prevTitle = document.title;
    document.title = `CampusSync | ${title}`;
    return () => { document.title = prevTitle };
  }
}, [title, isUserVerified, isConnected]);


  return (
    <LoaderWrapper loading={!isUserVerified}>
      {isUserVerified ? children : null}
    </LoaderWrapper>
  );
};

export default MainLayout;

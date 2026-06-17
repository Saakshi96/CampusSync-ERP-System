// app/Layouts/MainLayout.js
import { checkTokens } from "@actions/Controllers/TokenController";
import { verifyAuth } from "@actions/Controllers/verificationController";
import LoaderWrapper from "@components/Loaders/LoaderWrapper";
import { serverBusyAlert, showNonternetAlert } from "@constants/Alerts";
import { ROUTES } from "@constants/routes";
import { useNetwork } from "@hooks/network/NetworkProvider";
import { setVerified } from "@redux/slices/authSlice";
import { setUserProfile } from "@redux/slices/userSlice";
import { router } from "expo-router";
import { useEffect, useRef } from "react";
import { Platform } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { sessionExpiredAlert } from "../../Constants/Alerts";
import ResponsiveDashboardLayout from "../Layouts/DashboardLayout";

const MAX_RETRIES = 3;
const RETRY_DELAY = 10000;

const MainLayout = ({
  children,
  title = "My App",
  loading = false,
  status = null,
}) => {
  const isUserVerified = useSelector((state) => state.auth.isVerified);
  const { isConnected, isChecking } = useNetwork();
  const retryCount = useRef(0);
  const dispatch = useDispatch();
  useEffect(() => {
    const verifyTokens = async () => {
      try {
        const hasTokens = await checkTokens();
        if (!hasTokens) {
          dispatch(setVerified(false));          
          router.replace(ROUTES.LOGIN);
          return;
        }
        if (isUserVerified) return;
        const res = await verifyAuth();
        if (res.success) {
          retryCount.current = 0;
          if (res.data?.isVerified) {
            dispatch(setVerified(res.data?.isVerified));
            dispatch(setUserProfile(res.data?.user));

            if (res.data?.user.isDeviceVerified == false  && res.data?.user.role === "student") {
              return router.push("/src/verification/device");
            }
          }
        } else if (res.status === 500) {
          if (retryCount.current < MAX_RETRIES) {
            retryCount.current += 1;
            console.log(`Retrying... attempt ${retryCount.current}`);
            setTimeout(verifyTokens, RETRY_DELAY);
          } else {
            serverBusyAlert();
          }
        } else {
          sessionExpiredAlert();
        }
      } catch (err) {
        console.log("Error verifying:", err);
        setLStatus(500);
        if (retryCount.current < MAX_RETRIES) {
          retryCount.current += 1;
          setTimeout(verifyTokens, RETRY_DELAY);
        } else {
          serverBusyAlert();
        }
      }
    };

    if (!isConnected && !isChecking) {
      showNonternetAlert();
    }

    if (isConnected) {
      verifyTokens();
    }

    if (Platform.OS === "web") {
      const prevTitle = document.title;
      document.title = `CampusSync | ${title}`;
      return () => {
        document.title = prevTitle;
      };
    }
  }, [title, isUserVerified, isConnected]);

  return (
    <LoaderWrapper
      loading={!isUserVerified || loading}
      status={isUserVerified ? status : 200}
    >
      <ResponsiveDashboardLayout title={title}>
        {isUserVerified ? children : null}
      </ResponsiveDashboardLayout>
    </LoaderWrapper>
  );
};

export default MainLayout;

// app/Layouts/MainLayout.js
import { checkTokens } from "@actions/Controllers/TokenController";
import { verifyAuth } from "@actions/Controllers/verificationController";
import LoaderWrapper from "@components/Loaders/LoaderWrapper";
import { serverBusyAlert, showNonternetAlert } from "@constants/Alerts";
import { ROUTES } from "@constants/routes";
import { useNetwork } from "@hooks/network/NetworkProvider";
import { setVerified } from "@redux/slices/authSlice";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Platform } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { sessionExpiredAlert } from "../../Constants/Alerts";
import ResponsiveDashboardLayout from '../Layouts/DashboardLayout';

const MAX_RETRIES = 3;
const RETRY_DELAY = 10000; // 10 sec

const MainLayout = ({
  children,
  title = "My App",
  loading = false,
  status = null,
}) => {
  const isUserVerified = useSelector((state) => state.auth.isVerified);
  const { isConnected, isChecking } = useNetwork();
  const [lStatus, setLStatus] = useState(null);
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

        const res = await verifyAuth();
        setLStatus(res.status);

        if (res.success) {
          retryCount.current = 0;
          if (res.data?.isVerified) {
            dispatch(setVerified(res.data?.isVerified));
          } else {
            sessionExpiredAlert();
          }
        } else if (res.status === 500) {
          if (retryCount.current < MAX_RETRIES) {
            retryCount.current += 1;
            console.log(`Retrying... attempt ${retryCount.current}`);
            setTimeout(verifyTokens, RETRY_DELAY);
          } else {
            serverBusyAlert();
          }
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

    if (isConnected && !isUserVerified) {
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
        status={status || lStatus}
      >
        <ResponsiveDashboardLayout title={title}>
        {isUserVerified ? children : null}

        </ResponsiveDashboardLayout>
      </LoaderWrapper>

  );
};

export default MainLayout;

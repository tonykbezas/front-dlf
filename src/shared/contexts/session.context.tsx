import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { StorageService } from "@core/storage/storage-repository.service.infrastructure";
import {
  ILoginPayloadProps,
  ISessionDataProps,
  ISignupPayloadProps,
} from "@core/auth/auth.interface.domain";
import {
  useMutationLogin,
  useMutationLogout,
  useMutationRefreshToken,
  useMutationSignup,
} from "@core/auth/use-queries.hook.application";
import { ITransmitterProps } from "@core/transmitter/transmitter.interface.domain";
import { _globalToastRef } from "./toast.context";
import { ToastMessageDefaultProps } from "@constants/default-properties/toast-default.props";
// import { useQueryClient } from "@tanstack/react-query";

interface AuthContextType {
  session: ISessionDataProps | null;
  isAuthenticated: boolean;
  loadingSession: boolean;
  setLoadingSession: React.Dispatch<React.SetStateAction<boolean>>;
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  login: (loginPayload: ILoginPayloadProps) => Promise<boolean>;
  signup: (signupPayload: ISignupPayloadProps) => Promise<boolean>;
  logout: () => Promise<void>;
  refreshAccessToken: (
    _refreshToken: string | null | undefined
  ) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const SessionProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [loadingSession, setLoadingSession] = useState(true);
  const [session, setSessionState] = useState<ISessionDataProps | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(
    session ? true : false
  );
  const [isPendingLogoutProcess, setIsPendingLogoutProcess] = useState(false);

  const { mutateAsync: asyncMutateLogin, isPending: isPendingLogin } =
    useMutationLogin({});

  const { mutateAsync: asyncMutateSignup, isPending: isPendingSignup } =
    useMutationSignup({});

  const { mutateAsync: asyncMutateLogout, isPending: isPendingLogout } =
    useMutationLogout({});

  const {
    mutateAsync: asyncMutateRefreshToken,
    isPending: isPendingRefreshToken,
  } = useMutationRefreshToken({});

  const login = async (loginPayload: ILoginPayloadProps) => {
    console.log("login");
    try {
      const response = await asyncMutateLogin({
        payload: loginPayload,
        serviceOptions: {
          showAlertMessage: true,
        },
      });
      console.log({ login: response });
      await setSession(response);

      return true;
    } catch (error) {
      return false;
    }
  };

  const signup = async (signinPayload: ISignupPayloadProps) => {
    console.log("signup");
    try {
      const response = await asyncMutateSignup({
        payload: signinPayload,
        serviceOptions: {
          showAlertMessage: true,
        },
      });

      console.log({ response });
      return await login({
        username: signinPayload.username,
        password: signinPayload.password,
      });
    } catch (error) {
      return false;
    }
  };

  const setSession = async (newSession: ISessionDataProps | null) => {
    if (newSession) {
      const refreshTokenEncripted = newSession?.refreshToken;
      const accesTokenEncripted = newSession?.accessToken;
      const userData = newSession?.user;
      const userTransmitters =
        (await StorageService.getItem<ITransmitterProps[]>(
          "userTransmitters"
        )) || [];

      const transmitters = newSession?.transmitters || userTransmitters;
      await StorageService.setItem("id", userData?.userId);
      await StorageService.setItem("userTransmitters", transmitters);
      await StorageService.setItem<string>("1", refreshTokenEncripted);
      await StorageService.setItem<string>("0", accesTokenEncripted);
      scheduleTokenRefresh(newSession);
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
      await StorageService.clear();
    }
    setSessionState(newSession);
    setTimeout(() => {
      setLoadingSession(false);
    }, 5000);
  };

  const cleanSession = () => {
    setLoadingSession(true);
    setIsAuthenticated(false);
    setSession(null);
    setTimeout(() => {
      setLoadingSession(false);
      setIsPendingLogoutProcess(false);
      _globalToastRef?.current?.show({
        severity: "success",
        summary: "Sesión cerrada exitosamente",
        life: ToastMessageDefaultProps.LIFE,
      });
    }, 500);
  };

  const logout = async () => {
    if (!isPendingLogoutProcess) {
      setIsPendingLogoutProcess(true);
      try {
        // await asyncMutateLogout({
        //   serviceOptions: {
        //     showAlertMessage: true,
        //     customMessage: {
        //       severity: "success",
        //       summary: "Sesión cerrada exitosamente",
        //     },
        //   },
        // });
        await asyncMutateLogout({});
        cleanSession();
      } catch (error) {
        cleanSession();
      }
    }
  };

  const refreshAccessToken = async (
    _refreshToken: string | null | undefined
  ) => {
    if (!_refreshToken) {
      console.log("refreshAccessToken cleanSession...");
      cleanSession();
      return;
    }

    try {
      const response = await asyncMutateRefreshToken({
        payload: { refreshToken: _refreshToken },
        serviceOptions: { showAlertMessage: false },
      });

      const userId = await StorageService.getItem("id");
      const userTransmitters =
        (await StorageService.getItem<ITransmitterProps[]>(
          "userTransmitters"
        )) || [];
      const newSession = {
        ...session,
        user: {
          ...session?.user,
          userId,
        },
        userTransmitters: [...userTransmitters],
        ...response,
      };

      setSession(newSession);
      // scheduleTokenRefresh(newSession);

      // console.log("Token is refreshed.");
      // setLoadingSession(false);
    } catch (error) {
      // console.error("Error al renovar token:", error);
      // logout();
      throw new Error("Error al renovar el acces token");
    }
  };

  const scheduleTokenRefresh = (sessionData: ISessionDataProps) => {
    if (sessionData.expiresIn < 300) {
      const refreshTime = sessionData.expiresIn * 1000 - 300000;
      setTimeout(
        () => refreshAccessToken(sessionData.refreshToken),
        refreshTime
      );
    }
  };

  const validateSession = async () => {
    console.log("validate sesion");
    const userId = await StorageService.getItem("id");
    const refreshToken = await StorageService.getItem<string>("1");
    const accessToken = await StorageService.getItem<string>("0");
    if (!userId || !refreshToken || !accessToken) {
      setLoadingSession(false);
    } else {
      setIsAuthenticated(true);
    }
  };

  useEffect(() => {
    validateSession();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        session,
        isAuthenticated,
        loadingSession,
        setLoadingSession,
        setIsAuthenticated,
        login,
        signup,
        logout,
        refreshAccessToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useSession = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useSession debe usarse dentro de un SessionProvider");
  }
  return context;
};

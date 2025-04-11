import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { StorageService } from "@core/storage/storage-repository.service.infrastructure";
import { ILoginPayloadProps } from "@core/auth/auth.interface.domain";
import {
  useMutationLogin,
  useMutationLogout,
  useMutationRefreshToken,
} from "@core/auth/use-queries.hook.application";

interface SessionData {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  refreshExpiresIn: number;
  tokenType: string;
  sessionState: string;
  scope: string;
}

interface AuthContextType {
  session: SessionData | null;
  isAuthenticated: boolean;
  loadingSession: boolean;
  setLoadingSession: React.Dispatch<React.SetStateAction<boolean>>;
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  login: (loginPayload: ILoginPayloadProps) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const SessionProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [loadingSession, setLoadingSession] = useState(true);
  const [session, setSessionState] = useState<SessionData | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(
    session ? true : false
  );

  const { mutateAsync: asyncMutateSignin, isPending: isPendingSignin } =
    useMutationLogin({});

  const { mutateAsync: asyncMutateLogout, isPending: isPendingLogout } =
    useMutationLogout({});

  const {
    mutateAsync: asyncMutateRefreshToken,
    isPending: isPendingRefreshToken,
  } = useMutationRefreshToken({});

  useEffect(() => {
    setLoadingSession(true);
    loadSession();
  }, []);

  const loadSession = async () => {
    const refreshToken = await StorageService.getItem<string>("refreshToken");
    refreshAccessToken(refreshToken);
  };

  const login = async (loginPayload: ILoginPayloadProps) => {
    try {
      const response = await asyncMutateSignin({
        payload: loginPayload,
        serviceOptions: {
          showAlertMessage: true,
        },
      });
      setSession(response);
      return true;
    } catch (error) {
      return false;
    }
  };

  const setSession = async (newSession: SessionData | null) => {
    if (newSession) {
      const refreshTokenEncripted = newSession?.refreshToken;
      const accesTokenEncripted = newSession?.accessToken;
      await StorageService.setItem<string>(
        "refreshToken",
        refreshTokenEncripted
      );
      await StorageService.setItem<string>("accessToken", accesTokenEncripted);
      scheduleTokenRefresh(newSession);
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
      await StorageService.clear();
    }
    setSessionState(newSession);
  };

  const cleanSession = () => {
    setLoadingSession(true);
    setIsAuthenticated(false);
    setSession(null);
    setTimeout(() => {
      setLoadingSession(false);
    }, 500);
  };

  const logout = async () => {
    // setLoadingSession(true);
    // setIsAuthenticated(false);
    // setSession(null);
    // setTimeout(() => {
    //   setLoadingSession(false);
    // }, 500);
    try {
      const response = await asyncMutateLogout({
        serviceOptions: {
          showAlertMessage: true,
          customMessage: {
            severity: 'success',
            summary: 'Sesión cerrada exitosamente'
          }
        },
      });
      cleanSession();
    } catch (error) {
      cleanSession();
    }
  };

  const refreshAccessToken = async (
    _refreshToken: string | null | undefined
  ) => {
    if (!_refreshToken) {
      cleanSession();
      return;
    }

    try {
      const response = await asyncMutateRefreshToken({
        payload: { refreshToken: _refreshToken },
        serviceOptions: { showAlertMessage: false },
      });

      const newSession = { ...session, ...response };
      setSession(newSession);
      scheduleTokenRefresh(newSession);
      // console.log("Token is refreshed.");
      setLoadingSession(false);
    } catch (error) {
      // console.error("Error al renovar token:", error);
      logout();
    }
  };

  const scheduleTokenRefresh = (sessionData: SessionData) => {
    if (sessionData.expiresIn < 300) {
      const refreshTime = sessionData.expiresIn * 1000 - 300000;
      setTimeout(
        () => refreshAccessToken(sessionData.refreshToken),
        refreshTime
      );
    }
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        isAuthenticated,
        loadingSession,
        setLoadingSession,
        setIsAuthenticated,
        login,
        logout,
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

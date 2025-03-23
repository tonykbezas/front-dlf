import { AppStateProvider } from "@contexts/app-state.context";
import { SessionProvider } from "@contexts/session.context";
import { ToastProvider } from "@contexts/toast.context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const ClientProvider = ({ children }: { children: React.ReactNode }) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: false,
      },
    },
  });

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <SessionProvider>
          <AppStateProvider> {children} </AppStateProvider>
        </SessionProvider>
      </ToastProvider>
    </QueryClientProvider>
  );
};

export default ClientProvider;

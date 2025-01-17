import { AppStateProvider } from "@contexts/app-state.context";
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
    // <SessionClientProvider session={session}>
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <AppStateProvider> {children} </AppStateProvider>
      </ToastProvider>
    </QueryClientProvider>
    // </SessionClientProvider>
  );
};

export default ClientProvider;

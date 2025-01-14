import { createContext, useContext, ReactNode } from 'react';

const SecretKeyContext = createContext<string | undefined>(undefined);

export const SecretKeyProvider = ({ children }: { children: ReactNode }) => {
  // En un entorno de producción, considera usar una forma más segura de manejar claves
  const secretKey = process.env.NEXTAUTH_SECRET; // Esto solo se ejecuta en el servidor

  return (
    <SecretKeyContext.Provider value={secretKey}>
      {children}
    </SecretKeyContext.Provider>
  );
};

export const useSecretKey = () => {
  const context = useContext(SecretKeyContext);
  if (!context) {
    throw new Error('useSecretKey must be used within a SecretKeyProvider');
  }
  return context;
};

import { useAppState } from '@contexts/app-state.context';
import { App, KonstaProvider, Page } from 'konsta/react';
import '../../styles/globals.styles.css';
import { useEffect, useMemo, useState } from 'react';

const KonstaLayoutComponent = ({
  children,
  pageClassName,
}: {
  children: React.ReactNode;
  pageClassName: string;
}): React.ReactElement => {
  const { platform, hideMenu } = useAppState();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true); // Marca cuando el cliente está completamente hidratado
  }, []);

  // Clase fija durante el renderizado inicial
  const pageClass = useMemo(() => {
    if (!hydrated) return `${pageClassName} body-app-with-menu`; // Valor predeterminado
    return `${pageClassName} ${platform === 'web' && !hideMenu ? ' body-app-with-menu' : ' body-app-without-menu'}`;
  }, [platform, hideMenu, pageClassName, hydrated]);

  return (
    <KonstaProvider theme="material">
      <App theme="material" safeAreas dark={false}>
        <Page className={pageClass}>{children}</Page>
      </App>
    </KonstaProvider>
  );
};

export default KonstaLayoutComponent;

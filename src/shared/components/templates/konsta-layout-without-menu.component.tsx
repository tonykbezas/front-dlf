import { App, KonstaProvider, Page } from 'konsta/react';
import '../../styles/globals.styles.css';
import { Capacitor } from '@capacitor/core';
import { useMediaQueryStyle } from '@utils/helpers/use-media-query-style.hook';

const KonstaLayoutWithoutComponent = ({
  children,
  pageClassName,
}: {
  children: React.ReactNode;
  pageClassName: string;
}): React.ReactElement => {
  const isMobile = useMediaQueryStyle('(max-width: 800px)');

  return (
    <KonstaProvider theme="material">
      <App theme="material" safeAreas dark={false}>
        <Page
          className={`${pageClassName} ${
            Capacitor.getPlatform() === 'web'
              ? isMobile
                ? 'android'
                : 'web'
              : Capacitor.getPlatform() === 'web'
                ? ' body-app-with-menu'
                : ' body-app-without-menu'
          }`}
        >
          {children}
        </Page>
      </App>
    </KonstaProvider>
  );
};

export default KonstaLayoutWithoutComponent;

import { IonApp, setupIonicReact } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import AppLayoutComponent from "@templates/app/app-layout.component";

import ClientProvider from "@providers/client-provider";
import "./theme/variables.css";
import "./shared/styles/globals.styles.css";

setupIonicReact();

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <ClientProvider>
          <AppLayoutComponent />
        </ClientProvider>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;

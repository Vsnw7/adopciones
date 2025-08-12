import {
  IonApp, IonMenu, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonSplitPane, IonRouterOutlet, setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Switch, Route, Redirect } from 'react-router-dom';

import Tabs from './pages/Tabs';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

import './index.css';
import './app.css';
import './theme.css';

setupIonicReact();

export default function App() {

  return (
    <IonApp>
      <IonSplitPane contentId="main-content">
        <IonMenu side="start" contentId="main-content">

          <IonHeader>
            <IonToolbar>
              <IonTitle>Menú</IonTitle>
            </IonToolbar>
          </IonHeader>

          <IonContent>
            <IonList>
              <IonItem routerLink="/tabs/agregar" routerDirection="none">Agregar Mascota</IonItem>
              <IonItem routerLink="/tabs/contacto" routerDirection="none">Contacto</IonItem>
            </IonList>
          </IonContent>
        </IonMenu>

        <IonReactRouter>
          <IonRouterOutlet id="main-content">
            <Switch>
              <Route path="/tabs" component={Tabs} />
              <Redirect exact from="/" to="/tabs/inicio" />
            </Switch>
          </IonRouterOutlet>
        </IonReactRouter>

      </IonSplitPane>
    </IonApp>
  );
}
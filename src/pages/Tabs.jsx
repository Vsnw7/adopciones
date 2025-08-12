import React from 'react'
import { IonTabs, IonRouterOutlet, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/react'
import { Switch, Route, Redirect } from 'react-router-dom'
import { home as homeIcon, paw as pawIcon, add as addIcon, heart as heartIcon, chatbubble as chatIcon } from 'ionicons/icons'
import Inicio from './Inicio'
import ListaMascotas from './ListaMascotas'
import AgregarMascota from './AgregarMascota'
import Adopciones from './Adopciones'
import Contacto from './Contacto'
import Acerca from './Acerca'

export default function Tabs() {
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Switch>
          <Route exact path="/tabs/inicio" component={Inicio} />
          <Route exact path="/tabs/lista" component={ListaMascotas} />
          <Route exact path="/tabs/agregar" component={AgregarMascota} />
          <Route exact path="/tabs/adopciones" component={Adopciones} />
          <Route exact path="/tabs/contacto" component={Contacto} />
          <Route exact path="/tabs/acerca" component={Acerca} />
          <Route exact path="/tabs" render={() => <Redirect to="/tabs/inicio" />} />
        </Switch>
      </IonRouterOutlet>

      <IonTabBar slot="bottom">
        <IonTabButton tab="inicio" href="/tabs/inicio">
          <IonIcon icon={homeIcon} />
          <IonLabel>Inicio</IonLabel>
        </IonTabButton>

        <IonTabButton tab="adopciones" href="/tabs/adopciones">
          <IonIcon icon={heartIcon} />
          <IonLabel>Adopciones</IonLabel>
        </IonTabButton>

        <IonTabButton tab="lista" href="/tabs/lista">
          <IonIcon icon={pawIcon} />
          <IonLabel>Lista</IonLabel>
        </IonTabButton>

        <IonTabButton tab="acerca" href="/tabs/acerca">
          <IonIcon icon={chatIcon} />
          <IonLabel>Acerca</IonLabel>
        </IonTabButton>

      </IonTabBar>
    </IonTabs>
  )
}



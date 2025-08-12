import { IonPage, IonHeader, IonToolbar, IonImg, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButtons, IonMenuButton } from '@ionic/react'
import React from 'react'

export default function Acerca() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Acerca de Nosotros</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonImg src="/perrito2.png" alt="Inicio Adopciones" style={{ maxHeight: '100vh' }} />
            <IonCardTitle>Sobre la aplicación</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Nuestra misión es conectar a mascotas sin hogar con familias amorosas y responsables. A través de nuestra plataforma, facilitamos el proceso de adopción, haciéndolo seguro y sencillo para todos.
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonImg src="/adopciones2.png" alt="Inicio Adopciones" style={{ maxHeight: '100vh' }} />
          </IonCardHeader>
        </IonCard>
      </IonContent>
    </IonPage>
  )
}


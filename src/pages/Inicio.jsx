import React from 'react'
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButtons,
  IonMenuButton,
  // ¡FALTABAN ESTAS IMPORTACIONES!
  IonSegment, 
  IonSegmentButton,
  IonLabel, IonImg
} from '@ionic/react'
import { useState } from 'react';
import { useHistory } from 'react-router-dom';

export default function Inicio() {
  const [segmentValue, setSegmentValue] = useState('info');
  const [showAlert, setShowAlert] = useState(false);
  const history = useHistory();

  const navigateToAdopciones = () => {
    history.push('/tabs/adopciones');
  };

  const navigateToContactoContacto = () => {
    history.push('/tabs/contacto');
  };

  const showAlertMessage = () => {
    setShowAlert(true);
  };

  const renderContent = () => {
  if (segmentValue === 'info') {
    return (
      <div>
        <p>En cada sección puedes: <br></br>
        - Explorar perfiles detallados de mascotas disponibles para adopción. Cada perfil incluye fotos, una breve descripción, su historial médico y el contacto de su cuidador. <br /><br />
        - Si eres un cuidador o rescatista, puedes registrar fácilmente una mascota que necesita un nuevo hogar. Solo tienes que llenar un formulario con sus datos y fotos para que aparezca en nuestra lista. <br /><br />
        - Si tienes preguntas, sugerencias o necesitas ayuda, no dudes en contactarnos. Estamos aquí para asistirte en cada paso del proceso.
        </p>
      </div>
    );
  } else if (segmentValue === 'proyecto') {
    return (
      <div>
        <p>Nuestro equipo está formado por voluntarios y amantes de los animales.</p>
        <p>El proyecto 'Adopta un Amigo' nació de la pasión de un pequeño grupo de voluntarios por el bienestar animal. Observamos la necesidad de una plataforma que simplificara la adopción y decidimos crear una herramienta tecnológica para hacer una diferencia.</p>
        <p>El objetivo principal es la adopción responsable, la transparencia y el amor por los animales. Creemos firmemente que cada mascota merece una segunda oportunidad y un hogar seguro.</p>
      </div>
    );
  }
  return null;
};

return (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonButtons slot="start">
          <IonMenuButton />
        </IonButtons>
        <IonTitle>Inicio</IonTitle>
      </IonToolbar>
    </IonHeader>

    <IonContent fullscreen className="ion-padding">
      <IonCard>
        <IonCardHeader>
          <IonImg src="/adopciones.png" alt="Inicio Adopciones" style={{ maxHeight: '100vh' }} />
          <IonCardTitle className="ion-text-center"> 🐾 Bienvenido a Adopta Un Amigo 🐾</IonCardTitle>
        </IonCardHeader>

        <IonCardContent>
          Aquí puedes registrar mascotas que necesitan un hogar y ver la lista para ayudarles a encontrar adopción.
        </IonCardContent>
      </IonCard>

      <IonSegment value={segmentValue} onIonChange={e => setSegmentValue(e.detail.value || 'info')} className="ion-margin-top"
          style={{
            position: 'relative',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <IonSegmentButton value="info">
            <IonLabel>Información de la aplicación</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="proyecto">
            <IonLabel>Conoce el proyecto</IonLabel>
          </IonSegmentButton>
        </IonSegment>

      <div className="ion-padding">
          {renderContent()}
      </div>
      
            
    </IonContent>
  </IonPage>
);
}
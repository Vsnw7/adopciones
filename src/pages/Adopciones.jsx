import { IonPage, IonHeader, IonToolbar, IonTitle,IonImg, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButtons, IonMenuButton } from '@ionic/react'

export default function Adopciones() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Adopciones</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonImg src="/adopcion.png" alt="Inicio Adopciones" style={{ maxHeight: '100vh' }} />
            
            <IonCardTitle>Proceso de adopción</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <b>1. Explora nuestra lista de mascotas.</b><br />
            Toma tu tiempo para explorar los perfiles de todas las mascotas que buscan un hogar. Cada uno tiene una historia única y necesidades específicas. Usa los filtros si buscas algo en particular. <br /><br />
            <b>2. Contáctanos.</b> <br/>
            Una vez que encuentres a tu compañero ideal, haz clic en el botón 'Adoptar' o visita nuestra sección de contacto para iniciar el proceso. Te guiaremos a través de los requisitos y el siguiente paso.<br /><br/>
            <b>3. Conoce a tu futuro mejor amigo.</b> <br/>
            Coordinaremos una visita para que puedas conocer a la mascota en persona. Es el momento perfecto para ver si hay una conexión <br /><br />
            <b>4. Adopción responsable.</b> <br/>
            Una vez que todo esté en orden, te ayudaremos con la documentación para que la adopción sea oficial. ¡Felicidades, le has dado un hogar para siempre a un animal necesitado!
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonImg src="/perrito.png" alt="Inicio Adopciones" style={{ maxHeight: '100vh' }} />
            <IonCardTitle>Requisitos</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <b>1.Tener un hogar seguro y estable.</b> <br/> 
            Buscamos un entorno donde la mascota se sienta protegida y querida. Por eso, pedimos que el adoptante tenga un espacio adecuado, ya sea una casa con jardín o un departamento que ofrezca comodidad. <br /><br />
            <b>2. Compromiso a largo plazo con el bienestar animal. </b><br/>
            La adopción es una responsabilidad de por vida. El compromiso incluye proporcionar alimentación adecuada, visitas regulares al veterinario, ejercicio y, sobre todo, mucho amor y paciencia. <br /><br />
            <b>3. Capacidad para cubrir sus necesidades.</b> <br/>
            Esto incluye los costos de alimentación, atención médica, vacunas, juguetes y otros cuidados esenciales que aseguran una vida feliz y saludable para la mascota.
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  )
}


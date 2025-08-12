import React, { useState } from 'react'
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonButtons, IonMenuButton } from '@ionic/react'

const CONTACT_KEY = 'contactos'

export default function Contacto() {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [mensaje, setMensaje] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const obj = { id: Date.now(), nombre, email, mensaje }
    const arr = JSON.parse(localStorage.getItem(CONTACT_KEY) || '[]')
    arr.push(obj)
    localStorage.setItem(CONTACT_KEY, JSON.stringify(arr))
    setNombre('')
    setEmail('')
    setMensaje('')
    alert('Mensaje enviado. Gracias!')
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Contacto</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <form onSubmit={handleSubmit}>
          <IonItem>
            <IonLabel position="stacked">Nombre</IonLabel>
            <IonInput value={nombre} onIonChange={(e) => setNombre(e.target.value)} required />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Email</IonLabel>
            <IonInput value={email} onIonChange={(e) => setEmail(e.target.value)} type="email" />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Mensaje</IonLabel>
            <IonTextarea value={mensaje} onIonChange={(e) => setMensaje(e.target.value)} />
          </IonItem>

          <div style={{ marginTop: 50 }}>
            <IonButton type="submit" expand="block">Enviar</IonButton>
          </div>
        </form>
      </IonContent>
    </IonPage>
  )
}


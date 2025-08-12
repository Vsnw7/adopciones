import React, { useState } from 'react'
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonItem, IonLabel, IonButton, IonTextarea, IonFab, IonFabButton, IonIcon, IonButtons, IonMenuButton } from '@ionic/react'
import { useHistory } from 'react-router-dom'
import { camera as cameraIcon } from 'ionicons/icons'
import { Camera, CameraResultType } from '@capacitor/camera'

const STORAGE_KEY = 'mascotas'

export default function AgregarMascota() {
  const [nombre, setNombre] = useState('')
  const [edad, setEdad] = useState('')
  const [raza, setRaza] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [imagen, setImagen] = useState(null)
  const history = useHistory()

  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setImagen(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const tomarFoto = async () => {
    try {
      const photo = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl, 
        source: 'CAMERA' 
      })
      setImagen(photo.dataUrl)
    } catch (error) {
      console.error('Error al tomar la foto', error)
    }
  }


  const handleSubmit = (e) => {
    e.preventDefault()
    const nueva = { id: Date.now(), nombre, edad, raza, descripcion, imagen }
    const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    current.push(nueva)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current))
    // limpiar
    setNombre('')
    setEdad('')
    setRaza('')
    setDescripcion('')
    setImagen(null)
    // ir a lista
    history.push('/tabs/lista')
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Agregar Mascota</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <form onSubmit={handleSubmit}>
          <IonItem>
            <IonLabel position="stacked">Nombre:</IonLabel>
            <IonInput value={nombre} onIonChange={(e) => setNombre(e.target.value)} required />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Edad:</IonLabel>
            <IonInput value={edad} onIonChange={(e) => setEdad(e.target.value)} />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Raza:</IonLabel>
            <IonInput value={raza} onIonChange={(e) => setRaza(e.target.value)} />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Descripción:</IonLabel>
            <IonTextarea value={descripcion} onIonChange={(e) => setDescripcion(e.target.value)} />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Imagen (desde tu celular)</IonLabel>
            <input type="file" accept="image/*" onChange={handleImageChange} />
          </IonItem>

          <div style={{ marginTop: 50 }}>
            <IonButton onClick={tomarFoto} >
              <IonIcon icon={cameraIcon} slot="start" />
              Tomar Foto
            </IonButton>
          </div>

          <div style={{ marginTop: 50 }}>
            <IonButton type="submit" expand="block">Guardar mascota 🐶</IonButton>
          </div>
        </form>

        
      </IonContent>
    </IonPage>
  )
}


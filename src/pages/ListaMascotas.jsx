import React, { useEffect, useState } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonGrid, IonRow, IonCol, IonFab, IonFabButton, IonIcon, IonButtons, IonMenuButton, IonAlert } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { trash as trashIcon, add as addIcon } from 'ionicons/icons';

const STORAGE_KEY = 'mascotas';

export default function ListaMascotas() {
    const [mascotas, setMascotas] = useState([]);
    const [showInterestAlert, setShowInterestAlert] = useState(false);
    const [selectedMascota, setSelectedMascota] = useState(null);
    const history = useHistory();

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        setMascotas(saved);
    }, []);

    const handleDelete = (id) => {
        const filtered = mascotas.filter(m => m.id !== id);
        setMascotas(filtered);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonMenuButton />
                    </IonButtons>
                    <IonTitle>Lista de Mascotas</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
                {mascotas.length === 0 && <p>No hay mascotas registradas todavía.</p>}

                <IonGrid>
                    <IonRow>
                        {mascotas.map(m => (
                            <IonCol size="12" sizeMd="6" key={m.id}>
                                <IonCard>
                                    <IonCardHeader>
                                        <IonCardTitle>{m.nombre}</IonCardTitle>
                                    </IonCardHeader>
                                    <IonCardContent>
                                        {m.imagen && <img src={m.imagen} alt={m.nombre} style={{ width: '100%', borderRadius: 8 }} />}
                                        <p><b>Edad:</b> {m.edad}</p>
                                        <p><b>Raza:</b> {m.raza}</p>
                                        <p>{m.descripcion}</p>
                                        <div style={{ display: 'flex', gap: 8 }}>
                                            <IonButton onClick={() => {
                                                setSelectedMascota(m);
                                                setShowInterestAlert(true);
                                            }}>
                                                Interesado
                                            </IonButton>
                                            <IonButton color="danger" onClick={() => handleDelete(m.id)}>
                                                <IonIcon icon={trashIcon} slot="start" /> Eliminar
                                            </IonButton>
                                        </div>
                                    </IonCardContent>
                                </IonCard>
                            </IonCol>
                        ))}
                    </IonRow>
                </IonGrid>

                <IonFab vertical="bottom" horizontal="end" slot="fixed">
                    <IonFabButton onClick={() => history.push('/tabs/agregar')}>
                        <IonIcon icon={addIcon} />
                    </IonFabButton>
                </IonFab>

                <IonAlert
                    isOpen={showInterestAlert}
                    onDidDismiss={() => setShowInterestAlert(false)}
                    header={'Interés en adoptar'}
                    message={`Estás interesado en adoptar a ${selectedMascota?.nombre}. Puedes contactar a la persona responsable a través de la sección de contacto.`}
                    buttons={['OK :)']}
                />
            </IonContent>
        </IonPage>
    );
}
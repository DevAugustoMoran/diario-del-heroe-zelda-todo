import { IonButton, IonContent, IonInput, IonLabel, IonPage, IonSegment, IonSegmentButton, IonSelect, IonSelectOption, IonTextarea, useIonToast, useIonViewWillEnter } from '@ionic/react';
import { useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import Banner from '../components/Banner';
import { GAMES } from '../games';
import { useTasks } from '../store';
import { TaskType, TYPE_INFO } from '../types';

const AddTask: React.FC = () => {
  const { addTask } = useTasks();
  const history = useHistory();
  const location = useLocation();
  const [toast] = useIonToast();
  const [gameId, setGameId] = useState<string>('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<TaskType>('trabajo');
  const [error, setError] = useState('');

  // Cada vez que se entra a la pantalla se limpia el formulario y se lee el juego sugerido.
  useIonViewWillEnter(() => {
    const preset = new URLSearchParams(location.search).get('juego') ?? '';
    setGameId(GAMES.some((g) => g.id === preset) ? preset : '');
    setTitle(''); setDescription(''); setType('trabajo'); setError('');
  }, [location.search]);

  const save = () => {
    if (!gameId) return setError('Elige el juego al que pertenece la tarea.');
    if (!title.trim()) return setError('Escribe un título para la tarea.');
    if (!description.trim()) return setError('Escribe una descripción para la tarea.');
    addTask({ title: title.trim(), description: description.trim(), type, gameId });
    toast({ message: '¡Tarea añadida a tu diario!', duration: 1500, color: 'success', position: 'top' });
    history.push(`/juego/${gameId}`);
  };

  return (
    <IonPage>
      <Banner title="Nueva tarea" />
      <IonContent fullscreen>
        <div className="page form">
          <label className="field-label">Juego de la saga</label>
          <IonSelect value={gameId} placeholder="Selecciona un juego" interface="action-sheet" cancelText="Cancelar" className="field"
            onIonChange={(e) => { setGameId(e.detail.value); setError(''); }} aria-label="Juego de la saga">
            {GAMES.map((g) => <IonSelectOption key={g.id} value={g.id}>{g.title} ({g.year})</IonSelectOption>)}
          </IonSelect>

          <label className="field-label">Título</label>
          <IonInput value={title} placeholder="Ej.: Conseguir el escudo Hylia" className="field" maxlength={80}
            onIonInput={(e) => { setTitle(e.detail.value ?? ''); setError(''); }} aria-label="Título" />

          <label className="field-label">Descripción</label>
          <IonTextarea value={description} placeholder="Describe qué debes lograr…" className="field" rows={4} maxlength={400}
            onIonInput={(e) => { setDescription(e.detail.value ?? ''); setError(''); }} aria-label="Descripción" />

          <label className="field-label">Tipo</label>
          <IonSegment value={type} onIonChange={(e) => setType((e.detail.value as TaskType) ?? 'trabajo')} className="seg">
            {(Object.keys(TYPE_INFO) as TaskType[]).map((k) => (
              <IonSegmentButton key={k} value={k}><IonLabel>{TYPE_INFO[k].icon} {TYPE_INFO[k].label}</IonLabel></IonSegmentButton>
            ))}
          </IonSegment>

          {error && <div className="error" role="alert">{error}</div>}
          <IonButton expand="block" className="cta" onClick={save}>Guardar en el diario</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};
export default AddTask;

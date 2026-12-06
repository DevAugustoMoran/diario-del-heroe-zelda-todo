import { IonBackButton, IonButton, IonButtons, IonContent, IonIcon, IonPage, useIonAlert } from '@ionic/react';
import { checkmarkCircleOutline, refreshOutline, trashOutline } from 'ionicons/icons';
import { useHistory, useParams } from 'react-router-dom';
import Banner from '../components/Banner';
import { getGame } from '../games';
import { useTasks } from '../store';
import { TYPE_INFO } from '../types';

const TaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getTask, toggleTask, deleteTask } = useTasks();
  const history = useHistory();
  const [alert] = useIonAlert();
  const task = getTask(id);
  const back = <IonButtons slot="start"><IonBackButton defaultHref="/inicio" text="" /></IonButtons>;

  if (!task) {
    return (
      <IonPage>
        <Banner title="Detalle de tarea" start={back} />
        <IonContent><div className="page"><div className="empty">Esta tarea ya no existe.</div></div></IonContent>
      </IonPage>
    );
  }
  const game = getGame(task.gameId);
  const info = TYPE_INFO[task.type];

  const confirmDelete = () =>
    alert({
      header: 'Eliminar tarea',
      message: '¿Eliminar esta tarea? Esta acción no se puede deshacer.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => { deleteTask(task.id); history.goBack(); } },
      ],
    });

  return (
    <IonPage>
      <Banner title="Detalle de tarea" start={back} />
      <IonContent fullscreen>
        <div className="page">
          {game && (
            <div className="game-hero small" style={{ background: `linear-gradient(135deg, ${game.accent2}, ${game.accent})` }} onClick={() => history.push(`/juego/${game.id}`)}>
              <div className="hero-sub">{game.year} · {game.platform}</div>
              <div className="hero-title-sm">{game.title}</div>
            </div>
          )}
          <div className="card detail">
            <div className="detail-label">Título</div>
            <h2 className="detail-title">{task.title}</h2>
            <div className="detail-label">Descripción</div>
            <p className="detail-text">{task.description}</p>
            <div className="detail-label">Tipo</div>
            <p><span className="chip" style={{ background: info.color }}>{info.icon} {info.label}</span></p>
            <div className="detail-label">Estado</div>
            <p><span className={`status ${task.completed ? 'ok' : 'pend'}`}>{task.completed ? '✔ Completada' : '⏳ Pendiente'}</span></p>
          </div>
          <IonButton expand="block" className="cta" onClick={() => toggleTask(task.id)}>
            <IonIcon slot="start" icon={task.completed ? refreshOutline : checkmarkCircleOutline} />
            {task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}
          </IonButton>
          <IonButton expand="block" fill="outline" className="btn-delete" onClick={confirmDelete}>
            <IonIcon slot="start" icon={trashOutline} /> Eliminar tarea
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};
export default TaskDetail;

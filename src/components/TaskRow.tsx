import { IonButton, IonCheckbox, IonIcon, useIonAlert } from '@ionic/react';
import { trashOutline } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { Task, TYPE_INFO } from '../types';
import { getGame } from '../games';
import { useTasks } from '../store';

interface Props { task: Task; showGame?: boolean }

const TaskRow: React.FC<Props> = ({ task, showGame }) => {
  const { toggleTask, deleteTask } = useTasks();
  const history = useHistory();
  const [alert] = useIonAlert();
  const info = TYPE_INFO[task.type];
  const game = getGame(task.gameId);

  const confirmDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    alert({
      header: 'Eliminar tarea',
      message: `¿Eliminar «${task.title}»? Esta acción no se puede deshacer.`,
      buttons: [{ text: 'Cancelar', role: 'cancel' }, { text: 'Eliminar', role: 'destructive', handler: () => deleteTask(task.id) }],
    });
  };

  return (
    <div className={`task-row ${task.completed ? 'done' : ''}`} onClick={() => history.push(`/tarea/${task.id}`)} role="button" tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') history.push(`/tarea/${task.id}`); }}>
      <div onClick={(e) => e.stopPropagation()}>
        <IonCheckbox checked={task.completed} onIonChange={() => toggleTask(task.id)} aria-label={`Marcar «${task.title}» como completada`} />
      </div>
      <div className="task-main">
        <div className="task-title">{task.title}</div>
        <div className="task-meta">
          <span className="chip" style={{ background: info.color }}>{info.icon} {info.label}</span>
          {showGame && game && <span className="game-tag">{game.title}</span>}
        </div>
      </div>
      <IonButton fill="clear" color="danger" onClick={confirmDelete} aria-label={`Eliminar «${task.title}»`}>
        <IonIcon slot="icon-only" icon={trashOutline} />
      </IonButton>
    </div>
  );
};
export default TaskRow;

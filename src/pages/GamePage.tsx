import { IonBackButton, IonButtons, IonContent, IonFab, IonFabButton, IonIcon, IonPage, IonSegment, IonSegmentButton, IonLabel, useIonToast } from '@ionic/react';
import { add, addCircleOutline } from 'ionicons/icons';
import { useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import Banner from '../components/Banner';
import Hearts from '../components/Hearts';
import TaskRow from '../components/TaskRow';
import { getGame } from '../games';
import { useTasks } from '../store';

type Filter = 'pend' | 'done' | 'all';

const GamePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const game = getGame(id);
  const { tasks, addTask } = useTasks();
  const history = useHistory();
  const [filter, setFilter] = useState<Filter>('pend');
  const [toast] = useIonToast();

  if (!game) {
    return (
      <IonPage>
        <Banner title="Juego no encontrado" start={<IonButtons slot="start"><IonBackButton defaultHref="/juegos" text="" /></IonButtons>} />
        <IonContent><div className="page"><div className="empty">Este juego no existe en la saga.</div></div></IonContent>
      </IonPage>
    );
  }

  const mine = tasks.filter((t) => t.gameId === game.id);
  const done = mine.filter((t) => t.completed).length;
  const percent = mine.length ? Math.round((done / mine.length) * 100) : 0;
  const shown = mine.filter((t) => (filter === 'all' ? true : filter === 'done' ? t.completed : !t.completed));
  const existing = new Set(mine.map((t) => t.title));
  const suggestions = game.goals.filter((g) => !existing.has(g));

  const addGoal = (goal: string) => {
    addTask({ title: goal, description: `Meta sugerida de ${game.title}.`, type: 'trabajo', gameId: game.id });
    toast({ message: 'Meta añadida a tu diario', duration: 1400, color: 'success', position: 'top' });
  };

  return (
    <IonPage>
      <Banner title={game.title} start={<IonButtons slot="start"><IonBackButton defaultHref="/juegos" text="" /></IonButtons>} />
      <IonContent fullscreen>
        <div className="page">
          <div className="game-hero" style={{ background: `linear-gradient(135deg, ${game.accent2}, ${game.accent})` }}>
            <div className="hero-sub">{game.year} · {game.platform}</div>
            <h1>{game.title}</h1>
            <Hearts percent={percent} />
            <div className="hero-small">{done} de {mine.length} metas completadas</div>
          </div>

          <IonSegment value={filter} onIonChange={(e) => setFilter((e.detail.value as Filter) ?? 'pend')} className="seg">
            <IonSegmentButton value="pend"><IonLabel>Pendientes</IonLabel></IonSegmentButton>
            <IonSegmentButton value="done"><IonLabel>Hechas</IonLabel></IonSegmentButton>
            <IonSegmentButton value="all"><IonLabel>Todas</IonLabel></IonSegmentButton>
          </IonSegment>

          {shown.length === 0 && <div className="empty">{filter === 'done' ? 'Todavía no has completado metas en este juego.' : 'No hay tareas aquí. Añade una meta con el botón dorado.'}</div>}
          {shown.map((t) => <TaskRow key={t.id} task={t} />)}

          {suggestions.length > 0 && (
            <>
              <h2 className="section">Metas sugeridas</h2>
              {suggestions.map((s) => (
                <button key={s} className="suggestion" onClick={() => addGoal(s)}>
                  <IonIcon icon={addCircleOutline} /> <span>{s}</span>
                </button>
              ))}
            </>
          )}
        </div>
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => history.push(`/agregar?juego=${game.id}`)} aria-label="Añadir tarea a este juego">
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};
export default GamePage;

import { IonContent, IonPage } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import Banner from '../components/Banner';
import Hearts from '../components/Hearts';
import TaskRow from '../components/TaskRow';
import { GAMES } from '../games';
import { useTasks } from '../store';

const Home: React.FC = () => {
  const { tasks } = useTasks();
  const history = useHistory();
  const pending = tasks.filter((t) => !t.completed);
  const done = tasks.length - pending.length;
  const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  const byGame = GAMES.map((g) => {
    const list = tasks.filter((t) => t.gameId === g.id);
    return { g, total: list.length, done: list.filter((t) => t.completed).length };
  }).filter((x) => x.total > 0);

  return (
    <IonPage>
      <Banner title="Diario del Héroe" />
      <IonContent fullscreen>
        <div className="page">
          <div className="hero">
            <div className="hero-sub">Crónicas de Hyrule</div>
            <h1>¡Bienvenido, héroe!</h1>
            <p>Organiza las metas de cada aventura de la saga y mantén tu diario al día.</p>
          </div>

          <div className="stats">
            <div className="stat" data-testid="stat-pending">
              <div className="stat-num">{pending.length}</div>
              <div className="stat-label">Pendientes</div>
            </div>
            <div className="stat done" data-testid="stat-done">
              <div className="stat-num">{done}</div>
              <div className="stat-label">Completadas</div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">Salud del héroe</div>
            <Hearts percent={percent} />
            <div className="muted">{percent}% de las tareas completadas ({done} de {tasks.length})</div>
          </div>

          <h2 className="section">Progreso por juego</h2>
          {byGame.length === 0 && <div className="empty">Aún no hay tareas. ¡Comienza una aventura desde «Nueva tarea»!</div>}
          {byGame.map(({ g, total, done: d }) => (
            <div key={g.id} className="game-progress" onClick={() => history.push(`/juego/${g.id}`)} role="button" tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter') history.push(`/juego/${g.id}`); }}>
              <div className="strip" style={{ background: `linear-gradient(180deg, ${g.accent}, ${g.accent2})` }} />
              <div className="gp-body">
                <div className="gp-title">{g.title}</div>
                <div className="bar"><div className="bar-fill" style={{ width: `${(d / total) * 100}%`, background: g.accent }} /></div>
                <div className="muted">{d} de {total} completadas</div>
              </div>
            </div>
          ))}

          <h2 className="section">Próximas misiones</h2>
          {pending.length === 0 && <div className="empty">¡No hay tareas pendientes! Hyrule está en paz.</div>}
          {pending.slice(0, 5).map((t) => <TaskRow key={t.id} task={t} showGame />)}
        </div>
      </IonContent>
    </IonPage>
  );
};
export default Home;

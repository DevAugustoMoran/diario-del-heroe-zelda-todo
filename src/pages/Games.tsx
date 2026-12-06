import { IonContent, IonPage, IonSearchbar } from '@ionic/react';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import Banner from '../components/Banner';
import { GAMES } from '../games';
import { useTasks } from '../store';

const Games: React.FC = () => {
  const { tasks } = useTasks();
  const history = useHistory();
  const [q, setQ] = useState('');
  const list = GAMES.filter((g) => g.title.toLowerCase().includes(q.toLowerCase()) || String(g.year).includes(q));

  return (
    <IonPage>
      <Banner title="Juegos de la saga" />
      <IonContent fullscreen>
        <div className="page">
          <IonSearchbar value={q} placeholder="Buscar juego o año" onIonInput={(e) => setQ(e.detail.value ?? '')} className="search" />
          {list.length === 0 && <div className="empty">No se encontraron juegos.</div>}
          {list.map((g) => {
            const mine = tasks.filter((t) => t.gameId === g.id);
            const pend = mine.filter((t) => !t.completed).length;
            const done = mine.length - pend;
            return (
              <div key={g.id} className="game-card" onClick={() => history.push(`/juego/${g.id}`)} role="button" tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') history.push(`/juego/${g.id}`); }}>
                <div className="strip" style={{ background: `linear-gradient(180deg, ${g.accent}, ${g.accent2})` }} />
                <div className="gp-body">
                  <div className="gp-title">{g.title}</div>
                  <div className="muted">{g.year} · {g.platform}</div>
                  <div className="badges">
                    <span className="badge pend">{pend} pendientes</span>
                    <span className="badge ok">{done} completadas</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </IonContent>
    </IonPage>
  );
};
export default Games;

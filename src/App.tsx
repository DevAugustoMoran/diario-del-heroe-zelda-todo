import { IonApp, IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Redirect, Route } from 'react-router-dom';
import { addCircleOutline, bookOutline, homeOutline } from 'ionicons/icons';
import { TaskProvider } from './store';
import Home from './pages/Home';
import Games from './pages/Games';
import GamePage from './pages/GamePage';
import AddTask from './pages/AddTask';
import TaskDetail from './pages/TaskDetail';

const App: React.FC = () => (
  <IonApp>
    <TaskProvider>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route exact path="/inicio" component={Home} />
            <Route exact path="/juegos" component={Games} />
            <Route exact path="/juego/:id" component={GamePage} />
            <Route exact path="/agregar" component={AddTask} />
            <Route exact path="/tarea/:id" component={TaskDetail} />
            <Route exact path="/"><Redirect to="/inicio" /></Route>
          </IonRouterOutlet>
          <IonTabBar slot="bottom">
            <IonTabButton tab="inicio" href="/inicio">
              <IonIcon icon={homeOutline} />
              <IonLabel>Inicio</IonLabel>
            </IonTabButton>
            <IonTabButton tab="juegos" href="/juegos">
              <IonIcon icon={bookOutline} />
              <IonLabel>Juegos</IonLabel>
            </IonTabButton>
            <IonTabButton tab="agregar" href="/agregar">
              <IonIcon icon={addCircleOutline} />
              <IonLabel>Nueva tarea</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </TaskProvider>
  </IonApp>
);

export default App;

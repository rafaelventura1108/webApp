import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { homeOutline, listOutline, gridOutline } from 'ionicons/icons';
import { Redirect, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import TasksPage from './pages/TasksPage.jsx';
import CategoriesPage from './pages/CategoriesPage.jsx';

export function IonicReactRouterApp() {
  return (
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route exact path="/home" component={HomePage} />
            <Route exact path="/tasks" component={TasksPage} />
            <Route exact path="/categories" component={CategoriesPage} />
            <Redirect exact from="/" to="/home" />
          </IonRouterOutlet>
          <IonTabBar slot="bottom">
            <IonTabButton tab="home" href="/home">
              <IonIcon icon={homeOutline} />
              <IonLabel>Início</IonLabel>
            </IonTabButton>
            <IonTabButton tab="tasks" href="/tasks">
              <IonIcon icon={listOutline} />
              <IonLabel>Tarefas</IonLabel>
            </IonTabButton>
            <IonTabButton tab="categories" href="/categories">
              <IonIcon icon={gridOutline} />
              <IonLabel>Categorias</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </IonApp>
  );
}

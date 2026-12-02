import { IonButton, IonContent, IonIcon, IonPage } from '@ionic/react';
import { arrowForwardOutline, sparklesOutline } from 'ionicons/icons';
import { useMemo, useState } from 'react';
import { useHistory } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import TaskItem from '../components/TaskItem.jsx';
import AddTaskModal from '../components/AddTaskModal.jsx';
import { useTasks, today } from '../context/TasksContext.jsx';

export default function HomePage() {
  const { tasks, addTask, toggleTask } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const history = useHistory();
  const todaysTasks = useMemo(() => tasks.filter((task) => task.dueDate === today()), [tasks]);
  const completed = todaysTasks.filter((task) => task.completed).length;
  const progress = todaysTasks.length ? Math.round((completed / todaysTasks.length) * 100) : 0;
  const pendingTasks = todaysTasks.filter((task) => !task.completed).slice(0, 3);
  const dateLabel = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());

  return (
    <IonPage>
      <IonContent fullscreen className="app-content">
        <main className="page-shell home-shell">
          <PageHeader eyebrow={dateLabel} title="Oi, que bom ter você." />
          <section className="welcome-card">
            <div className="welcome-copy">
              <span className="welcome-kicker"><IonIcon icon={sparklesOutline} /> SEU DIA, NO SEU RITMO</span>
              <h2>Pequenos passos<br />também te levam longe.</h2>
              <p>Você está indo muito bem. Continue assim!</p>
            </div>
            <div className="progress-ring" style={{ '--progress': `${progress}%` }}>
              <div><strong>{progress}%</strong><span>do dia</span></div>
            </div>
            <div className="welcome-foot">
              <span>{completed} de {todaysTasks.length} tarefas concluídas</span>
              <span className="welcome-sun">☼</span>
            </div>
          </section>

          <section className="quick-stats" aria-label="Resumo das tarefas">
            <div className="stat-card">
              <span className="stat-icon stat-violet">✳</span>
              <div><strong>{tasks.filter((task) => !task.completed).length}</strong><span>em aberto</span></div>
            </div>
            <div className="stat-card">
              <span className="stat-icon stat-green">✓</span>
              <div><strong>{tasks.filter((task) => task.completed).length}</strong><span>concluídas</span></div>
            </div>
          </section>

          <section className="section-heading">
            <div><p className="eyebrow">COM CALMA, UMA DE CADA VEZ</p><h2>Para hoje</h2></div>
            <button className="text-link" onClick={() => history.push('/tasks')}>
              Ver todas <IonIcon icon={arrowForwardOutline} />
            </button>
          </section>

          <div className="task-list home-task-list">
            {pendingTasks.length ? (
              pendingTasks.map((task) => (
                <TaskItem key={task.id} task={task} onToggle={toggleTask} compact />
              ))
            ) : (
              <div className="empty-state">
                <span>🌿</span><h3>Dia mais leve por aqui</h3>
                <p>Não há tarefas pendentes para hoje. Aproveite esse momento!</p>
              </div>
            )}
          </div>

          <IonButton className="home-add-button" expand="block" onClick={() => setIsModalOpen(true)}>
            + Adicionar uma tarefa
          </IonButton>
          <AddTaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={addTask} />
        </main>
      </IonContent>
    </IonPage>
  );
}

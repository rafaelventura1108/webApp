import { useEffect, useMemo, useState } from 'react';
import { IonContent, IonPage, IonSearchbar, IonSegment, IonSegmentButton, IonLabel } from '@ionic/react';
import { useLocation } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import TaskItem from '../components/TaskItem.jsx';
import AddTaskModal from '../components/AddTaskModal.jsx';
import { useTasks, today } from '../context/TasksContext.jsx';

const filters = [
  { value: 'todas', label: 'Todas' },
  { value: 'hoje', label: 'Hoje' },
  { value: 'pendentes', label: 'A fazer' },
  { value: 'concluidas', label: 'Feitas' },
];

export default function TasksPage() {
  const { tasks, addTask, toggleTask, removeTask } = useTasks();
  const [filter, setFilter] = useState('todas');
  const [query, setQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const category = new URLSearchParams(location.search).get('categoria');
    if (category) {
      setQuery('');
      setFilter('todas');
    }
  }, [location.search]);

  const category = new URLSearchParams(location.search).get('categoria');
  const visibleTasks = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('pt-BR');
    return tasks.filter((task) => {
      const matchesFilter =
        filter === 'hoje' ? task.dueDate === today()
          : filter === 'pendentes' ? !task.completed
            : filter === 'concluidas' ? task.completed
              : true;
      const matchesCategory = !category || task.category === category;
      const matchesQuery =
        !normalizedQuery ||
        `${task.title} ${task.description} ${task.category}`.toLocaleLowerCase('pt-BR').includes(normalizedQuery);
      return matchesFilter && matchesCategory && matchesQuery;
    });
  }, [tasks, filter, category, query]);

  return (
    <IonPage>
      <IonContent fullscreen className="app-content">
        <main className="page-shell">
          <PageHeader
            eyebrow="SEU ESPAÇO DE ORGANIZAÇÃO"
            title={category || 'Minhas tarefas'}
            subtitle={`${tasks.length} ${tasks.length === 1 ? 'tarefa' : 'tarefas'} no total`}
            onAdd={() => setIsModalOpen(true)}
          />
          <IonSearchbar
            className="task-search"
            placeholder="Buscar uma tarefa..."
            value={query}
            onIonInput={(event) => setQuery(event.detail.value || '')}
            debounce={150}
          />
          <IonSegment
            className="task-filters"
            value={filter}
            onIonChange={(event) => setFilter(event.detail.value || 'todas')}
            scrollable
          >
            {filters.map((item) => (
              <IonSegmentButton key={item.value} value={item.value}>
                <IonLabel>{item.label}</IonLabel>
              </IonSegmentButton>
            ))}
          </IonSegment>
          <div className="list-count">
            <span>{category ? `Categoria ${category}` : 'Sua lista'}</span>
            <span>{visibleTasks.length} {visibleTasks.length === 1 ? 'item' : 'itens'}</span>
          </div>
          <div className="task-list">
            {visibleTasks.length ? visibleTasks.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={toggleTask} onRemove={removeTask} />
            )) : (
              <div className="empty-state">
                <span>🪴</span>
                <h3>Nada por aqui ainda</h3>
                <p>Tente mudar o filtro ou adicione uma tarefa nova.</p>
              </div>
            )}
          </div>
          <AddTaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={addTask} />
        </main>
      </IonContent>
    </IonPage>
  );
}

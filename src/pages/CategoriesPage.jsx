import { IonContent, IonIcon, IonPage } from '@ionic/react';
import { bookOutline, briefcaseOutline, heartOutline, personOutline } from 'ionicons/icons';
import { useMemo } from 'react';
import { useHistory } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { taskCategories, useTasks } from '../context/TasksContext.jsx';

const categoryIcons = {
  briefcase: briefcaseOutline,
  person: personOutline,
  heart: heartOutline,
  book: bookOutline,
};

export default function CategoriesPage() {
  const { tasks } = useTasks();
  const history = useHistory();
  const categoryStats = useMemo(
    () => taskCategories.map((category) => {
      const categoryTasks = tasks.filter((task) => task.category === category.name);
      return {
        ...category,
        total: categoryTasks.length,
        completed: categoryTasks.filter((task) => task.completed).length,
      };
    }),
    [tasks],
  );

  return (
    <IonPage>
      <IonContent fullscreen className="app-content">
        <main className="page-shell">
          <PageHeader
            eyebrow="CADA COISA NO SEU LUGAR"
            title="Categorias"
            subtitle="Encontre seu próximo passo."
          />
          <section className="category-banner">
            <div className="category-banner-mark">✳</div>
            <div><h2>Organize do seu jeito</h2><p>Toque em uma categoria para ver suas tarefas.</p></div>
          </section>
          <section className="category-grid">
            {categoryStats.map((category) => {
              const remaining = category.total - category.completed;
              return (
                <button
                  type="button"
                  className={`category-card category-card-${category.color}`}
                  key={category.name}
                  onClick={() => history.push(`/tasks?categoria=${encodeURIComponent(category.name)}`)}
                >
                  <span className={`category-icon category-icon-${category.color}`}>
                    <IonIcon icon={categoryIcons[category.icon]} />
                  </span>
                  <span className="category-card-name">{category.name}</span>
                  <span className="category-card-count">
                    {category.total === 0
                      ? 'Comece por aqui'
                      : `${remaining} ${remaining === 1 ? 'pendente' : 'pendentes'}`}
                  </span>
                  <span className="category-card-bottom">
                    <span>{category.completed} de {category.total} concluídas</span>
                    <span aria-hidden="true">↗</span>
                  </span>
                </button>
              );
            })}
          </section>
          <p className="category-tip">✦ &nbsp; Uma lista mais clara deixa a mente mais leve.</p>
        </main>
      </IonContent>
    </IonPage>
  );
}

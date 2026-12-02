import { IonButton, IonIcon } from '@ionic/react';
import { checkmarkOutline, closeOutline, timeOutline } from 'ionicons/icons';

const formatDate = (date) => {
  if (!date) return 'Sem data';
  const parsed = new Date(`${date}T00:00:00`);
  return parsed.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
};

export default function TaskItem({ task, onToggle, onRemove, compact = false }) {
  return (
    <article className={`task-item ${task.completed ? 'is-complete' : ''} ${compact ? 'compact' : ''}`}>
      <button
        className="task-check"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? `Reabrir ${task.title}` : `Concluir ${task.title}`}
        aria-pressed={task.completed}
      >
        {task.completed && <IonIcon icon={checkmarkOutline} />}
      </button>
      <div className="task-copy">
        <h3>{task.title}</h3>
        {!compact && task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={`category-pill category-${task.category.toLowerCase()}`}>{task.category}</span>
          {!compact && (
            <span className="task-date">
              <IonIcon icon={timeOutline} />
              {formatDate(task.dueDate)}
            </span>
          )}
          {!compact && <span className={`priority priority-${task.priority}`}>{task.priority}</span>}
        </div>
      </div>
      {!compact && (
        <IonButton
          fill="clear"
          className="delete-task"
          aria-label={`Excluir ${task.title}`}
          onClick={() => onRemove(task.id)}
        >
          <IonIcon slot="icon-only" icon={closeOutline} />
        </IonButton>
      )}
    </article>
  );
}

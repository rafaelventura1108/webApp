import { IonButton, IonIcon } from '@ionic/react';
import { addOutline } from 'ionicons/icons';

export default function PageHeader({ eyebrow, title, subtitle, onAdd, actionLabel }) {
  return (
    <header className="page-header">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {onAdd && (
        <IonButton
          className="header-add"
          fill="solid"
          shape="round"
          aria-label={actionLabel || 'Adicionar tarefa'}
          onClick={onAdd}
        >
          <IonIcon slot="icon-only" icon={addOutline} />
        </IonButton>
      )}
    </header>
  );
}

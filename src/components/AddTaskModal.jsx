import { useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonModal,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { today } from '../context/TasksContext.jsx';

export default function AddTaskModal({ isOpen, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Pessoal');
  const [priority, setPriority] = useState('media');
  const [dueDate, setDueDate] = useState(today());
  const [error, setError] = useState('');

  const reset = () => {
    setTitle('');
    setDescription('');
    setCategory('Pessoal');
    setPriority('media');
    setDueDate(today());
    setError('');
  };

  const close = () => {
    reset();
    onClose();
  };

  const save = () => {
    if (!title.trim()) {
      setError('Dê um nome para sua tarefa antes de salvar.');
      return;
    }
    onSave({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      dueDate,
    });
    close();
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={close} className="task-modal">
      <IonHeader>
        <IonToolbar>
          <IonTitle>Nova tarefa</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={close}>Cancelar</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="modal-intro">
          <span className="modal-sparkle">✳</span>
          <h2>Um passo de cada vez.</h2>
          <p>Adicione os detalhes para deixar tudo mais fácil.</p>
        </div>
        <IonItem className="form-field" lines="none">
          <IonLabel position="stacked">O que você precisa fazer? *</IonLabel>
          <IonInput
            value={title}
            placeholder="Ex.: Preparar apresentação"
            onIonInput={(event) => {
              setTitle(event.detail.value || '');
              setError('');
            }}
          />
        </IonItem>
        {error && <p className="form-error" role="alert">{error}</p>}
        <IonItem className="form-field" lines="none">
          <IonLabel position="stacked">Uma observação (opcional)</IonLabel>
          <IonTextarea
            value={description}
            placeholder="Mais detalhes sobre a tarefa..."
            autoGrow
            onIonInput={(event) => setDescription(event.detail.value || '')}
          />
        </IonItem>
        <div className="form-grid">
          <IonItem className="form-field" lines="none">
            <IonLabel position="stacked">Categoria</IonLabel>
            <IonSelect value={category} onIonChange={(event) => setCategory(event.detail.value)}>
              <IonSelectOption value="Trabalho">Trabalho</IonSelectOption>
              <IonSelectOption value="Pessoal">Pessoal</IonSelectOption>
              <IonSelectOption value="Saúde">Saúde</IonSelectOption>
              <IonSelectOption value="Estudos">Estudos</IonSelectOption>
            </IonSelect>
          </IonItem>
          <IonItem className="form-field" lines="none">
            <IonLabel position="stacked">Prioridade</IonLabel>
            <IonSelect value={priority} onIonChange={(event) => setPriority(event.detail.value)}>
              <IonSelectOption value="alta">Alta</IonSelectOption>
              <IonSelectOption value="media">Média</IonSelectOption>
              <IonSelectOption value="baixa">Baixa</IonSelectOption>
            </IonSelect>
          </IonItem>
        </div>
        <IonItem className="form-field" lines="none">
          <IonLabel position="stacked">Data</IonLabel>
          <IonInput
            type="date"
            value={dueDate}
            onIonChange={(event) => setDueDate(event.detail.value || '')}
          />
        </IonItem>
        <IonButton expand="block" className="save-task-button" onClick={save}>
          Salvar tarefa
        </IonButton>
      </IonContent>
    </IonModal>
  );
}

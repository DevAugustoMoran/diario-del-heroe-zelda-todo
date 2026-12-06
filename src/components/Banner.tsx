import { IonHeader, IonTitle, IonToolbar } from '@ionic/react';

/** Encabezado con adorno dorado reutilizable. */
const Banner: React.FC<{ title: string; start?: React.ReactNode; end?: React.ReactNode }> = ({ title, start, end }) => (
  <IonHeader className="ion-no-border">
    <IonToolbar>
      {start}
      <IonTitle>{title}</IonTitle>
      {end}
    </IonToolbar>
  </IonHeader>
);
export default Banner;

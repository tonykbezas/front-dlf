
import { useEffect, useState } from 'react';
import { useTransmitter } from '../hooks/use-transmitter.hook';
import { TransmitterTableComponent } from '../components/transmitter-table.component';
import { TransmitterFilterComponent } from '../components/transmitter-filter.component';
import { useAppState } from '@contexts/app-state.context';
import { Button } from 'primereact/button';
import { useIonRouter } from '@ionic/react';

export const TransmitterSearchContainer = () => {
  const [visible, setVisible] = useState<boolean>(false);
  const router = useIonRouter();
  const {
    transmitterPaginated,
    isPendingTransmitterPaginated,
    onCleanFilterTransmitter,
    onSubmitFilterTransmitter,
    useFormFilterTransmitter,
  } = useTransmitter();
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: 'Tabla de emisores',
      titlesPath: [
        { title: 'Emisores', path: '/transmitter/search/' },
      ],
      goBackRoute: '/transmitter/search',
      showGoBackButton: false,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Nuevo"
            icon="pi-plus"
            onClick={() => router.push('/transmitter/create')}
          />
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Filtrar"
            icon="pi-filter"
            onClick={() => setVisible(!visible)}
          />
        </>
      ),
    });
  }, []);
  return (
    <div className="flex flex-col justify-between gap-4">
      <TransmitterFilterComponent
        onHide={() => setVisible(!visible)}
        visible={visible}
        onSubmitFilterTransmitter={onSubmitFilterTransmitter}
        onCleanFilterTransmitter={onCleanFilterTransmitter}
        allTransmitter={[]}
        useFormFilterTransmitter={useFormFilterTransmitter}
      />
      <TransmitterTableComponent
        onSubmitFilterTransmitter={onSubmitFilterTransmitter}
        transmitterPaginated={transmitterPaginated}
        isPendingTransmitterPaginated={isPendingTransmitterPaginated}
      />
    </div>
  );
};

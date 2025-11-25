import { useTransmitter } from '../hooks/use-transmitter.hook';
import { TransmitterSharedContainer } from '../../shared/containers/transmitter-shared.container';
import { useAppState } from '@contexts/app-state.context';
import { useEffect } from 'react';
import { Button } from 'primereact/button';

export const TransmitterCreateContainer = () => {
  const {
    useFormTransmitter,
    transmitterTypes,
    transmitterTaxRegimeTypes,
    onSubmitCreateTransmitter
  } = useTransmitter();
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: 'Información del nuevo emisor',
      titlesPath: [
        { title: 'Emisores', path: '/transmitter/search/' },
        { title: 'Nuevo Emisor' },
      ],
      goBackRoute: '/transmitter/search',
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Guardar"
            icon="pi-save"
            onClick={(e) => {
              e.preventDefault();
              onSubmitCreateTransmitter(e);
            }}
          />
        </>
      ),
    });
  }, []);
  return (
    <div>
      <TransmitterSharedContainer useFormTransmitter={useFormTransmitter} />
    </div>
  );
};

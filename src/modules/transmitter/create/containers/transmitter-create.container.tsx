import { useTransmitter } from '../hooks/use-transmitter.hook';
import { TransmitterSharedContainer } from '../../shared/containers/transmitter-shared.container';
import { ITransmitterPayload } from '@core/transmitter/transmitter.interface.domain';
import { useAppState } from '@contexts/app-state.context';
import { useEffect } from 'react';
import { Button } from 'primereact/button';

export const TransmitterCreateContainer = () => {
  const { useFormTransmitter, mutateSaveTransmitter } = useTransmitter();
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
            onClick={useFormTransmitter.handleSubmit((data: ITransmitterPayload) => {
              mutateSaveTransmitter({
                payload: {
                  ...data,
                  obligedAccounting: data.obligedAccounting ? 'SI' : 'NO',
                  microenterpriseRegime: data.microenterpriseRegime ? 'SI' : 'NO',
                },
                serviceOptions: { showAlertMessage: true },
              });
              // router.push('/taxes/search');
            })}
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

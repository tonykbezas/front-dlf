import ProgressSpinnerComponent from '@atoms/progress-spinner/progress-spinner.component';
import { ITransmitterPayload } from '@core/transmitter/transmitter.interface.domain';
import { useEditTransmitter } from '../hooks/use-edit-transmitter.hook';
import { useEffect, useMemo } from 'react';
import { useAppState } from '@contexts/app-state.context';
import { Button } from 'primereact/button';
import { useParams } from 'react-router';
import { TransmitterSharedContainer } from '@modules/transmitter/shared/containers/transmitter-shared.container';

export const TransmitterEditContainer = () => {
  const params = useParams<{ id: string }>();
  const { transmitter, isPendingTransmitter, mutateUpdateTransmitter, useFormEditTransmitter } =
    useEditTransmitter(String(params?.id));
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  const isWebPlatform = useMemo(() => platform === "web", [platform]);
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: 'Información del impuesto',
      titlesPath: [
        { title: 'Impuestos', path: '/taxes/search/' },
        { title: 'Nuevo Impuesto' },
      ],
      goBackRoute: '/taxes/search',
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Editar"
            icon="pi-save"
            onClick={useFormEditTransmitter.handleSubmit((data: ITransmitterPayload) => {
              const transmitter = {
                businessName: data?.businessName,
                tradename: data?.tradename,
                rucNumber: data?.rucNumber,
                retentionAgent: data?.retentionAgent ? 'SI' : 'NO',
                obligedAccounting:
                  data?.obligedAccounting ? 'SI' : 'NO',
                taxpayer: data?.taxpayer,
                logo: data?.logo,
                electronicSignature: data?.electronicSignature,
                keyElectronicSignature: data?.keyElectronicSignature,
                microenterpriseRegime: data?.microenterpriseRegime ? 'SI' : 'NO',
              };
              mutateUpdateTransmitter({
                payload: {
                  ...transmitter,
                },
                serviceOptions: { showAlertMessage: true },
              });
              // router.push('/establishments/search');
            })}
          />
        </>
      ),
    });
  }, []);
  return (
    <div>
      {isPendingTransmitter ? (
        <ProgressSpinnerComponent />
      ) : (
        <TransmitterSharedContainer
          isWebPlatform={isWebPlatform}
          useFormTransmitter={useFormEditTransmitter}
          defaultValues={{ transmitter, isPendingTransmitter }}
        />
      )}
    </div>
  );
};

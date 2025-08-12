import { useTransmitter } from '../hooks/use-transmitter.hook';
import { TransmitterSharedContainer } from '../../shared/containers/transmitter-shared.container';
import { ITransmitterPayload } from '@core/transmitter/transmitter.interface.domain';
import { useAppState } from '@contexts/app-state.context';
import { useEffect } from 'react';
import { Button } from 'primereact/button';

export const TransmitterCreateContainer = () => {
  const { useFormTransmitter, mutateSaveTransmitter, transmitterTypes, isPendingTransmitterTaxRegimeTypes, transmitterTaxRegimeTypes } = useTransmitter();
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();

  const handleSave = (data: any) => {
    const formData = new FormData();

    // Campos de texto normales
    formData.append('businessName', data.businessName);
    formData.append('tradename', data.tradename || '');
    formData.append('completeAddress', data.completeAddress || '');
    formData.append('mobilePhone', data.mobilePhone || '');
    formData.append('rucNumber', data.rucNumber);
    formData.append('retentionAgent', data.retentionAgent || '');
    formData.append('transmitterTypeCode', data.transmitterTypeCode || '');
    formData.append('keyElectronicSignature', data.keyElectronicSignature || '');
    formData.append('taxpayer', data.taxpayer || '');
    formData.append('microenterpriseRegime', data.microenterpriseRegime ? 'SI' : 'NO');
    formData.append('obligedAccounting', data.obligedAccounting ? 'SI' : 'NO');
    formData.append('email', data.email);

    // Firma electrónica (archivo)
    if (data.electronicSignature instanceof File) {
      formData.append('electronicSignature', data.electronicSignature);
    }

    // Si tienes un logo u otro archivo, haz lo mismo:
    if (data.logo instanceof File) {
      formData.append('logo', data.logo);
    }

    mutateSaveTransmitter({
      payload: formData, // <- Ahora envías el FormData
      serviceOptions: { showAlertMessage: true },
    });
  };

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
            onClick={useFormTransmitter.handleSubmit(handleSave)}
          />
        </>
      ),
    });
  }, []);

  return (
    <div>
      <TransmitterSharedContainer
        useFormTransmitter={useFormTransmitter}
        transmitterTypes={transmitterTypes}
        transmitterTaxRegimeTypes={transmitterTaxRegimeTypes}
      />
    </div>
  );
};

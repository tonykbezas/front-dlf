import { useEditClient } from '../hooks/use-edit-client.hook';
import ProgressSpinnerComponent from '@atoms/progress-spinner/progress-spinner.component';
import { useEffect } from 'react';
import { Button } from 'primereact/button';
import { useAppState } from '@contexts/app-state.context';
import { ClientFormComponent } from '@modules/clients/shared/components/client-form.component';

export const ClientEditContainer = () => {
  const { setStatusBarProps, currentPathname, platform } = useAppState();
  const {
    isLoading,
    useFormEditClient,
    allIdentificationTypes,
    allClientTypes,
    onSubmitEditClients,
  } = useEditClient();

  const statusBar = {
    currentPath: currentPathname,
    pageTitle: 'Información del punto de emisión',
    titlesPath: [{ title: 'Buscar puntos de emisión', path: '/admin/emission-point/search/' }],
    goBackRoute: '/admin/emission-point/search',
    showGoBackButton: true,
    statusBarChildren: (
      <Button
        className={` ${platform === 'web' ? '' : 'min-w-full'}`}
        label="Actualizar"
        icon="pi-arrow-left"
        disabled={isLoading || !useFormEditClient.formState.isDirty}
        onClick={onSubmitEditClients}
      />
    ),
  };

  useEffect(() => {
    setStatusBarProps({ ...statusBar });
  }, [isLoading, useFormEditClient?.formState?.isDirty]);

  return isLoading ? (
    <ProgressSpinnerComponent
      progressSpinnerContainerProps={{
        className: 'w-full h-full flex justify-center items-center flex-col gap-2',
      }}
      showMessage={true}
    />
  ) : (
    <>
      <ClientFormComponent
        useFormClient={useFormEditClient}
        allClientTypes={allClientTypes}
        allIdentificationTypes={allIdentificationTypes}
      />
    </>
  );
};

import { useAppState } from '@contexts/app-state.context';
import { useEffect } from 'react';
import { Button } from 'primereact/button';
import { useCreateClient } from '../hooks/use-create emission-point.hook';
import { ClientFormComponent } from '../../shared/components/client-form.component';

export const ClientCreateContainer = () => {
  const { setStatusBarProps, currentPathname, platform } = useAppState();
  const { useFormClient, allClientTypes, allIdentificationTypes, onSubmitCreateClients } =
    useCreateClient();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: 'Información del nuevo punto de emisión',
      titlesPath: [{ title: 'Buscar puntos de emisión', path: '/admin/emission-point/search/' }],
      goBackRoute: '/admin/emission-point/search',
      showGoBackButton: true,
      statusBarChildren: (
        <Button
          className={` ${platform === 'web' ? '' : 'min-w-full'}`}
          label="Guardar"
          icon="pi-arrow-left"
          onClick={onSubmitCreateClients}
        />
      ),
    });
  }, []);

  return (
    <ClientFormComponent
      useFormClient={useFormClient}
      allClientTypes={allClientTypes}
      allIdentificationTypes={allIdentificationTypes}
    />
  );
};

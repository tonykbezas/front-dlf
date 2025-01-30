import { EmissionPointFormComponent } from '../../shared/components/emission-point-form.component';
import { useCreateEmissionPoint } from '../hooks/use-create emission-point.hook';
import { useAppState } from '@contexts/app-state.context';
import { useEffect } from 'react';
import { Button } from 'primereact/button';

export const EmissionPointsCreateContainer = () => {
  const { setStatusBarProps, currentPathname, platform } = useAppState();
  const { allEstablishmentByTransmitterId, useFormEmissionPoint, onSubmitCreateEmissionPoints } =
    useCreateEmissionPoint();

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
          onClick={onSubmitCreateEmissionPoints}
        />
      ),
    });
  }, []);

  return (
    <EmissionPointFormComponent
      useFormEmissionPoint={useFormEmissionPoint}
      allEstablishments={allEstablishmentByTransmitterId}
    />
  );
};

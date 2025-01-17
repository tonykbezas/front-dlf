import { useEffect } from 'react';
import { useAppState } from '@contexts/app-state.context';
import { Button } from 'primereact/button';
import TitleDescriptionComponent from '@molecules/textset/title-description.component';
import { UploadFileInputComponent } from '@molecules/data-inputs/upload-file-input.component';

export const ProfileViewContainer = () => {
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: 'Perfil de usuario',
      titlesPath: [
        // { title: 'Impuestos', path: '/profilees/search/' },
        { title: 'Perfil' },
      ],
      goBackRoute: '/profiles/search',
      showGoBackButton: false,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Guardar"
            icon="pi-save"
            onClick={() => console.log('')}
          />
        </>
      ),
    });
  }, []);
  return (
    <div>
      <div className="grid-row-columns">
        <UploadFileInputComponent type="image" />
        <TitleDescriptionComponent
          titleTextComponentProps={{
            text: 'Nombre : *',
          }}
          descriptionTextComponentProps={{
            text: 'Edison Narvaez',
          }}
        />

        <TitleDescriptionComponent
          titleTextComponentProps={{
            text: 'Correo electronico: *',
          }}
          descriptionTextComponentProps={{
            text: 'ecabezas@gmail.com',
          }}
        />
        <TitleDescriptionComponent
          titleTextComponentProps={{
            text: 'Telefono : *',
          }}
          descriptionTextComponentProps={{
            text: '0987371697',
          }}
        />
        <TitleDescriptionComponent
          titleTextComponentProps={{
            text: 'Dirección : *',
          }}
          descriptionTextComponentProps={{
            text: '0987371697',
          }}
        />
      </div>
    </div>
  );
};

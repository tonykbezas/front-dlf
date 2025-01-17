
import { useProfile } from '../hooks/use-profile.hook';
import { useEffect } from 'react';
import { useAppState } from '@contexts/app-state.context';
import { Button } from 'primereact/button';
import { ProfileSharedContainer } from '../../shared/profile-shared.container';

export const ProfileCreateContainer = () => {
  const { useFormProfile, mutateSaveProfile } = useProfile();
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
            onClick={useFormProfile.handleSubmit((data: any) => {
              mutateSaveProfile(data);
            })}
          />
        </>
      ),
    });
  }, []);
  return (
    <div>
      <ProfileSharedContainer useFormProfile={useFormProfile} />
    </div>
  );
};

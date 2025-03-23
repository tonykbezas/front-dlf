import { Dispatch, SetStateAction, useEffect, useMemo } from 'react';
import BreadcrumbBarComponent from './breadcrumb-bar.component';
import TextComponent from '@atoms/texts/text.component';
import CustomButtonComponent from '@atoms/buttons/custom-button.component';
import { useIonRouter } from '@ionic/react';
import { IStatusbarProps } from '@contexts/app-state.context';

const StatusBarComponent = ({
  statusBarProps,
  setStatusBarProps,
  currentPathname,
  platform,
}: {
  statusBarProps: IStatusbarProps | undefined;
  setStatusBarProps: Dispatch<SetStateAction<IStatusbarProps | undefined>>;
  currentPathname: string | undefined;
  platform: string;
}) => {
  const router = useIonRouter();
  // const { statusBarProps, setStatusBarProps, currentPathname, platform } = useAppState();

  const titlesPath = useMemo(() => {
    if (statusBarProps && currentPathname === statusBarProps.currentPath) {
      return statusBarProps?.titlesPath;
    }
    return undefined;
  }, [statusBarProps, currentPathname]);

  const returnPath = () => {
    if (statusBarProps?.goBackRoute) {
      router?.push(statusBarProps.goBackRoute);
      return;
    }

    if (titlesPath && titlesPath?.length > 1) {
      const penultimateRouteIndex = titlesPath?.length - 2;
      const backPath = titlesPath[penultimateRouteIndex];
      if (backPath?.path) {
        router?.push(backPath.path);
      }
    }
  };

  useEffect(() => {
    if (statusBarProps && currentPathname === statusBarProps.currentPath) {
      setStatusBarProps(undefined);
    }
  }, []);

  return (
    statusBarProps && (
      <div className={`flex gap-4 flex-col justify-between`}>
        <div
          className={`flex ${platform === 'web' ? ' flex-row gap-2 justify-between' : 'gap-4 flex-col-reverse'} w-full`}
        >
          {titlesPath ? <BreadcrumbBarComponent items={titlesPath} /> : <div></div>}
          {statusBarProps?.showGoBackButton && (
            <CustomButtonComponent
              customButtonContainerProps={{
                className: 'flex justify-end',
              }}
              buttonProps={{
                className: 'max-w-min',
                label: 'Regresar',
                icon: 'pi-arrow-left',
                onClick: () => returnPath(),
              }}
            />
          )}
        </div>
        {platform === 'web' ? <></> : <hr className="mt-2" />}
        <div className="statusbar-contianer flex justify-between flex-wrap gap-2 py-1">
          {statusBarProps?.pageTitle ? (
            <TextComponent
              textType="h2"
              text={statusBarProps?.pageTitle}
              textProps={{
                className: 'truncate font-bold min-w-max text-lg',
              }}
            />
          ) : (
            <div></div>
          )}
          <div
            className={` ${platform === 'web' ? 'flex justify-end flex-wrap' : 'w-full overflow-x-auto'} gap-2`}
          >
            <div
              className={`gap-2 ${platform === 'web' ? 'flex justify-end flex-wrap' : 'min-w-max grid grid-flow-col auto-cols-max place-content-center'}`}
            >
              {statusBarProps?.statusBarChildren}
            </div>
          </div>
        </div>
        {platform === 'web' ? <></> : <hr className="pb-4" />}
      </div>
    )
  );
};

export default StatusBarComponent;

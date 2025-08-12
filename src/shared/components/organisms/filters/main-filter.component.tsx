import { Sidebar } from 'primereact/sidebar';
import { Button } from 'primereact/button';
import { MainFilterComponentProps } from './filters.interfaces';
import SvgIconsSprite from '@atoms/icons/svg-icons-sprite.component';

export const MainFilterComponent: React.FC<MainFilterComponentProps> = ({
  children,
  sidebarProps,
  onSearch,
  onClean,
}) => {
  return (
    <Sidebar
      {...sidebarProps}
      position={sidebarProps?.position || 'right'}
      onHide={sidebarProps?.onHide}
      closeIcon={<SvgIconsSprite id={`icon-close`} height={30} width={30}/>}
      header={<span className="font-bold text-xl">{sidebarProps.title || 'Filtrar por'}</span>}
    >
      <div className="overflow-y-auto h-full">
        <div className="flex flex-col gap-4">{children}</div>
      </div>
      <div className="flex flex-col gap-4">
        <hr className="border-top-1" />
        <div className="flex flex-col gap-4">
          <Button
            className="w-full"
            onClick={() => {
              onSearch();
              sidebarProps?.onHide();
            }}
            label="Buscar"
          />
          <Button
            className="w-full"
            outlined
            onClick={() => {
              onClean();
              // sidebarProps?.onHide();
            }}
            label="Limpiar"
          />
        </div>
      </div>
    </Sidebar>
  );
};

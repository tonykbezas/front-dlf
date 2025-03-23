import { TaxSharedContainer } from '../../shared/containers/tax-shared.container';
import { useTax } from '../hooks/use-tax.hook';
import { ITaxPayload } from '@core/tax/tax.interface.domain';
import { useEffect } from 'react';
import { useAppState } from '@contexts/app-state.context';
import { Button } from 'primereact/button';

export const TaxesCreateContainer = () => {
  const { useFormTax, mutateSaveTax } = useTax();
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: 'Información del nuevo impuesto',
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
            label="Guardar"
            icon="pi-save"
            onClick={useFormTax.handleSubmit((data: ITaxPayload) => {
              mutateSaveTax(data);
            })}
          />
        </>
      ),
    });
  }, []);
  return (
    <div>
      <TaxSharedContainer useFormTax={useFormTax} />
    </div>
  );
};

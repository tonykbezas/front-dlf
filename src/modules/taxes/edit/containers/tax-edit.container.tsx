import { useEditTax } from '../hooks/use-edit-tax.hook';
import ProgressSpinnerComponent from '@atoms/progress-spinner/progress-spinner.component';
import { ITaxPayload } from '@core/tax/tax.interface.domain';
import { Button } from 'primereact/button';
import { useEffect } from 'react';
import { useAppState } from '@contexts/app-state.context';
import { useParams } from 'react-router';
import { TaxSharedContainer } from '@modules/taxes/shared/containers/tax-shared.container';

export const TaxEditContainer = () => {
  const params = useParams<{id: string}>();
  const { tax, isPendingTax, mutateUpdateTax, useFormEditTax } = useEditTax(String(params?.id));
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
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
            onClick={useFormEditTax.handleSubmit((data: ITaxPayload) => {
              mutateUpdateTax(data);
            })}
          />
        </>
      ),
    });
  }, []);

  return (
    <div>
      {isPendingTax ? (
        <ProgressSpinnerComponent />
      ) : (
        <TaxSharedContainer useFormTax={useFormEditTax} defaultValues={{ tax, isPendingTax }} />
      )}
    </div>
  );
};

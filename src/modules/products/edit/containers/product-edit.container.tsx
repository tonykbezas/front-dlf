import ProgressSpinnerComponent from '@atoms/progress-spinner/progress-spinner.component';
import { useEditProduct } from '../hooks/use-edit-product.hook';
import { Button } from 'primereact/button';
import { useEffect } from 'react';
import { useAppState } from '@contexts/app-state.context';
import { useParams } from 'react-router';
import { ProductSharedContainer } from '@modules/products/shared/containers/product-shared.container';

export const ProductEditContainer = () => {
  const params = useParams<{id: string}>();
  const { product, isPendingProduct, mutateUpdateProduct, useFormEditProduct } = useEditProduct(
    String(params?.id),
  );
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: 'Información del producto',
      titlesPath: [
        { title: 'Productos', path: '/products/search/' },
        { title: 'Editar Producto' },
      ],
      goBackRoute: '/products/search/',
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Editar"
            icon="pi-save"
            onClick={useFormEditProduct.handleSubmit((data: any) => {
              mutateUpdateProduct({
                payload: {
                  establishmentId: data?.establishmentId,
                  transmitterId: Number(data?.transmitterId),
                  productTypeCode: data?.productTypeCode,
                  name: data?.name,
                  code: data?.code,
                  auxiliaryCode: data?.auxiliaryCode,
                  value: data?.value,
                  description: data?.description,
                  primaryTax: data?.primaryTax,
                },
                serviceOptions: { showAlertMessage: true },
              })})}
          />
        </>
      ),
    });
  }, []);
  return (
    <div>
      {isPendingProduct ? (
        <ProgressSpinnerComponent />
      ) : (
        <ProductSharedContainer
          useFormProduct={useFormEditProduct}
          defaultValues={{ product, isPendingProduct }}
        />
      )}
    </div>
  );
};

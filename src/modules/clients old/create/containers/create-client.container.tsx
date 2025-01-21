import CustomButtonComponent from '@atoms/buttons/custom-button.component';
import TitleActionComponent from '@molecules/textset/title-action.component';
import { useClient } from '../hooks/use-client.hook';
import { ClientFormComponent } from '../../shared/component/client-form.component';
import { useIonRouter } from '@ionic/react';

export const ClientCreateContainer = () => {
  const { mutateSaveClient, useFormClient } = useClient();
  const router = useIonRouter();

  return (
    <div className="gap-4">
      <TitleActionComponent
        titleTextComponentProps={{ text: 'Información de nuevo cliente' }}
        actionButtons={[
          <CustomButtonComponent
            buttonProps={{
              label: 'Guardar',
              icon: 'pi-save',
              onClick: useFormClient.handleSubmit(async (formData: any) => {
                await mutateSaveClient(formData);
              }),
            }}
          />,
        ]}
      />
      <ClientFormComponent useFormClient={useFormClient} />
    </div>
  );
};
import CustomButtonComponent from '@atoms/buttons/custom-button.component';
import TitleActionComponent from '@molecules/textset/title-action.component';
import { ClientFormComponent } from '../../shared/component/client-form.component';
import { useClient } from '../../create/hooks/use-client.hook';

export const ClientEditContainer = () => {
  const {mutateSaveClient, useFormClient} = useClient();

  return(
    <div className='gap-4'>
      <TitleActionComponent
      titleTextComponentProps={{text: 'Información de cliente'}}
      actionButtons={[
        <CustomButtonComponent
        buttonProps={{label: 'Guardar',
          icon: 'pi-save',
          onClick: useFormClient.handleSubmit(async(formData: any) => {
            await mutateSaveClient(formData);
          })
        }}/>
      ]}/>
      <ClientFormComponent useFormClient={useFormClient}/>
    </div>
  )
}

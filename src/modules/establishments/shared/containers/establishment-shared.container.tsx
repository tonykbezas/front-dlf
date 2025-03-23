import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import TextInputComponent from "@molecules/data-inputs/text-input.component";
import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";

export interface IEstablishmentEditValues {
    establishment: IEstablishmentProps | undefined;
    isPendingEstablishment: boolean;
}

export const EstablishmentSharedContainer = ({
    useFormEstablishment,
    defaultValues,
}: {
    useFormEstablishment: UseFormReturn<any>;
    defaultValues?: IEstablishmentEditValues;
}) => {
    const { setValue, watch, register } = useFormEstablishment;
    useEffect(() => {
        if (defaultValues) {
            useFormEstablishment.reset({ ...defaultValues.establishment, ...defaultValues.establishment?.location });
        }
    }, [defaultValues?.isPendingEstablishment]);
    return (
        <div className="grid-row-columns">
            <TextInputComponent
                titleTextComponentProps={{
                    text: 'Código del establecimiento: *',
                }}
                inputDataComponentProps={{
                    ...register('code'),
                    placeholder: 'Ej.: IMP001',
                }}
            />
            <TextInputComponent
                titleTextComponentProps={{
                    text: 'Calle primaria:',
                }}
                inputDataComponentProps={{
                    ...register('mainStreet'),
                    placeholder: 'Ej.: IMP001',
                }}
            />
            <TextInputComponent
                titleTextComponentProps={{
                    text: 'Calle secundaria:',
                }}
                inputDataComponentProps={{
                    placeholder: 'Ej.: Impuesto a la renta',
                    onChange: (data) => {
                        setValue('secondaryStreet', data?.target?.value);
                    },
                    value: watch('secondaryStreet'),
                }}
            />
            <TextInputComponent
                titleTextComponentProps={{
                    text: 'Numeración:',
                }}
                inputDataComponentProps={{
                    placeholder: 'Ej.: 15%',
                    onChange: (data) => {
                        setValue('houseNumber', data?.target?.value);
                    },
                    value: watch('houseNumber'),
                }}
            />
            <TextInputComponent
                titleTextComponentProps={{
                    text: 'Dirección de establecimiento:',
                }}
                inputDataComponentProps={{
                    placeholder: 'Ej.: 15%',
                    readOnly: true,
                    value: watch('mainStreet') + ' ' + watch('secondaryStreet'),
                }}
            />
            <TextInputComponent
                titleTextComponentProps={{
                    text: 'URL sitio web:',
                }}
                inputDataComponentProps={{
                    placeholder: 'Ej.: 15%',
                    onChange: (data) => {
                        setValue('urlWeb', data?.target?.value);
                    },
                    value: watch('urlWeb'),
                }}
            />
        </div>
    );
};

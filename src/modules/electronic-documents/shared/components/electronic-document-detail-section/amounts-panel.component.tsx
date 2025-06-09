import { ITitleDescriptionComponentProps } from '@molecules/textset/textset.interface';
import TitleDescriptionComponent from '@molecules/textset/title-description.component';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { IAmmountData } from '../../interfaces/electronic-document.interface';
import { numberToMoneyAdapter } from '@utils/adapters/number-value.adapter';
import { IDataInputComponentProps } from '@molecules/data-inputs/data-input.interfaces';
import { InputNumberProps } from 'primereact/inputnumber';
import NumberInputComponent from '@molecules/data-inputs/number-input.component';

const AmmountPanelComponent = ({
  isWebPlatform,
  amountsDataList,
  totalValue,
  tipValue,
  setTipValue,
}: {
  isWebPlatform: boolean;
  amountsDataList: IAmmountData[];
  totalValue: number;
  tipValue: number;
  setTipValue: Dispatch<SetStateAction<number>>;
}): JSX.Element => {
  const [ammountDataFields, setAmmountDataFields] = useState<
    (ITitleDescriptionComponentProps &
      (IDataInputComponentProps<InputNumberProps> & { isInputNumber?: boolean }))[]
  >([]);

  const totalAmountDataField: ITitleDescriptionComponentProps = {
    titleDescriptionContainerProps: {
      className: 'grid grid-cols-2 gap-4 w-full',
    },
    titleTextComponentProps: {
      text: 'TOTAL:',
      textProps: {
        className: `text-right font-bold ${isWebPlatform ? 'text-2xl' : 'text-lg'}`,
      },
    },
    descriptionTextComponentProps: {
      text: '-',
      textProps: {
        className: `text-right ${isWebPlatform ? 'text-2xl' : 'text-lg'}`,
      },
    },
  };

  const generateAmmountDataFiled = (_amountsData: IAmmountData[]) => {
    const newAmmountDataFields: (ITitleDescriptionComponentProps &
      (IDataInputComponentProps<InputNumberProps> & { isInputNumber?: boolean }))[] =
      _amountsData.map((item) => {
        return item.isTipValue
          ? {
              descriptionTextComponentProps: {},
              titleDescriptionContainerProps: {},
              isInputNumber: true,
              componentContainerProps: {
                className: isWebPlatform ? 'grid grid-cols-2 gap-4 w-full' : 'flex flex-col w-full',
              },
              titleTextComponentProps: {
                text: item?.description || '',
                textProps: {
                  className: `text-right font-bold ${isWebPlatform ? '' : 'text-md'}`,
                },
              },
              inputDataComponentProps: {
                value: tipValue,
                onChange: (data) => {
                  setTipValue(data?.value || 0);
                },
                className: `text-right align-middle my-auto ${isWebPlatform ? '' : 'text-md'}`,
                inputClassName: 'text-right',
                showButtons: true,
                buttonLayout: 'horizontal',
                step: 0.25,
                mode: 'currency',
                currency: 'USD',
                decrementButtonClassName: 'p-button-danger',
                incrementButtonClassName: 'p-button-success',
                incrementButtonIcon: 'pi pi-plus',
                decrementButtonIcon: 'pi pi-minus',
              },
            }
          : {
              titleDescriptionContainerProps: {
                className: isWebPlatform ? 'grid grid-cols-2 gap-4 w-full' : 'flex flex-col w-full',
              },
              titleTextComponentProps: {
                text: item?.description || '',
                textProps: {
                  className: `text-right font-bold ${isWebPlatform ? '' : 'text-md'}`,
                },
              },
              descriptionTextComponentProps: {
                text: numberToMoneyAdapter({ value: item?.value }),
                textProps: {
                  className: `text-right align-middle my-auto ${isWebPlatform ? '' : 'text-md'}`,
                },
              },
              inputDataComponentProps: {},
            };
      }) || [];
    setAmmountDataFields(newAmmountDataFields || []);
  };

  useEffect(() => {
    if (amountsDataList) {
      generateAmmountDataFiled(amountsDataList);
      return;
    }
    setAmmountDataFields([]);
  }, [amountsDataList, isWebPlatform]);

  return (
    <div className={`flex flex-col justify-center  ${isWebPlatform ? 'max-w-max' : 'w-auto'}`}>
      <div
        className={`bg-[var(--light-color)] flex flex-col  rounded-t-lg ${isWebPlatform ? ' !gap-1 py-6 px-5' : ' py-3 px-3 !gap-4'}`}
      >
        {ammountDataFields?.map((amountData, index) => {
          return amountData?.isInputNumber ? (
            <NumberInputComponent
              key={'amount-' + index}
              onlyInput={true}
              componentContainerProps={amountData?.componentContainerProps!}
              titleTextComponentProps={amountData.titleTextComponentProps}
              inputDataComponentProps={amountData?.inputDataComponentProps}
            />
          ) : (
            <TitleDescriptionComponent
              key={'amount-' + index}
              titleDescriptionContainerProps={amountData?.titleDescriptionContainerProps!}
              titleTextComponentProps={amountData.titleTextComponentProps}
              descriptionTextComponentProps={amountData?.descriptionTextComponentProps}
            />
          );
        })}
      </div>
      <div
        className={`bg-[var(--dark-color)] text-[var(--light-color)] flex rounded-b-lg ${isWebPlatform ? ' pt-4 pb-3 px-6' : '  pt-2 pb-2 px-3'}`}
      >
        <TitleDescriptionComponent
          key={'total-value'}
          titleDescriptionContainerProps={totalAmountDataField?.titleDescriptionContainerProps}
          titleTextComponentProps={totalAmountDataField.titleTextComponentProps}
          descriptionTextComponentProps={{
            ...totalAmountDataField.descriptionTextComponentProps,
            text: numberToMoneyAdapter({ value: totalValue }),
          }}
        />
      </div>
    </div>
  );
};

export default AmmountPanelComponent;

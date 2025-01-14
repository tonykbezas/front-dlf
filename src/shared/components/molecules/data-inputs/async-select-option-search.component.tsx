import { IDataInputComponentProps } from './data-input.interfaces';
import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import SelectOptionInputComponent from './select-option-input.component';
import { DropdownProps } from 'primereact/dropdown';

const AsyncSelectOptionSearchComponent = ({
  clearInputValue,
  selectOptionInputComponentProps,
  loading,
  defaultValue,
  asyncSearchFunction,
  setClearInputValue,
}: {
  clearInputValue?: boolean;
  defaultValue?: any;
  setClearInputValue?: Dispatch<SetStateAction<boolean>>
  selectOptionInputComponentProps?: IDataInputComponentProps<DropdownProps>;
  loading: boolean;
  asyncSearchFunction: (data?: HTMLInputElement) => void;
}): JSX.Element => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [selectedValue, setSelectedValue] = useState<any>();
  const [inputValue, setInputValue] = useState<any>();
  const [showClear, setshowClear] = useState(false);
  
  useEffect(() => {
    if (clearInputValue) {
      setInputValue(undefined);
      setClearInputValue && setClearInputValue(false);
    }
  }, [clearInputValue]);

  useEffect(() => {
    if (defaultValue) {
      setInputValue(defaultValue);
      setshowClear(true);
    }
  }, [defaultValue]);

  return (
    <SelectOptionInputComponent
      {...selectOptionInputComponentProps}
      inputDataComponentProps={{
        ...selectOptionInputComponentProps?.inputDataComponentProps,
        options: selectOptionInputComponentProps?.inputDataComponentProps?.options || [],
        editable: true,
        inputId: 'dropdown-input-id',
        // optionLabel:
        //   selectOptionInputComponentProps?.inputDataComponentProps?.optionLabel || 'label',
        onChange: (eventData) => {
          !eventData?.value && setshowClear(false);

          if (typeof eventData?.value === 'object') {
            setSelectedValue(eventData?.value);
            setshowClear(true);
          } else {
            setSelectedValue(undefined);
          }
          
          setInputValue(eventData?.value);
          selectOptionInputComponentProps?.inputDataComponentProps?.onChange &&
            selectOptionInputComponentProps?.inputDataComponentProps?.onChange(eventData);
        },
        onInput: (eventData) => {
          setshowClear(true);
          setSelectedValue(undefined);
          setInputValue((eventData?.target as HTMLInputElement)?.value);
          asyncSearchFunction(eventData?.target as HTMLInputElement);
        },
        onFocus: () => {
          const triggerButton = dropdownRef?.current?.querySelector('.p-dropdown-trigger');
          (triggerButton as HTMLElement)?.click();
        },
        onBlur: () => {
          const triggerPanel = document?.querySelector('.p-dropdown-panel');
          if (!triggerPanel) {
            if (!selectedValue && inputValue) {
              setInputValue(undefined);
              setshowClear(false);
            }
          }
        },
        useOptionAsValue: true,
        showClear: showClear,
        ...(loading
          ? {
              virtualScrollerOptions: {
                showLoader: true,
                className: 'max-h-10',
                loading: true,
              },
            }
          : {}),
        value: inputValue,
        placeholder: `Buscar por ${selectOptionInputComponentProps?.inputDataComponentProps?.placeholder || ''}`,
        emptyMessage:
          selectOptionInputComponentProps?.inputDataComponentProps?.emptyMessage ||
          `Buscar por ${selectOptionInputComponentProps?.inputDataComponentProps?.placeholder || ''}`,
      }}
      componentContainerProps={{
        ...selectOptionInputComponentProps?.componentContainerProps,
        ref: dropdownRef,
        className: selectOptionInputComponentProps?.componentContainerProps?.className ?? 'py-4',
      }}
    />
  );
};

export default AsyncSelectOptionSearchComponent;

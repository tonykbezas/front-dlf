import React, { createContext, useContext, useRef, useState } from 'react';
import { Toast, ToastMessage, ToastProps } from 'primereact/toast';

export interface IShowProps {
  message: ToastMessage | ToastMessage[];
  toastProps?: ToastProps;
}

export const _globalToastRef = React.createRef<Toast>();

export interface IToastContextProps {
  showToast: (data: IShowProps) => void;
}

const ToastContext = createContext<IToastContextProps | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [dynamicToastProps, setDynamicToastProps] = useState<ToastProps>({ position: 'top-right' });

  const showToast = ({ message, toastProps = {} }: IShowProps) => {
    setDynamicToastProps(toastProps);
    _globalToastRef.current?.show(message);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <Toast ref={_globalToastRef} {...dynamicToastProps} />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast debe ser usado dentro de un ToastProvider');
  }
  return context;
};

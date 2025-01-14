import { Dialog } from 'konsta/react';
// import { Props } from 'konsta/react'

type DialogProps = React.ComponentProps<typeof Dialog>;


const DialogComponent = (dialogProps: DialogProps) => {
  return <Dialog {...dialogProps} />;
};

export default DialogComponent;

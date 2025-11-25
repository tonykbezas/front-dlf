import { Message } from 'primereact/message';
import { Tooltip } from 'primereact/tooltip';
import React, { useId } from 'react';

interface MessageComponentProps {
  messageText: string;
  containerProps?: any;
}

const MessageComponent = ({
  messageText,
  containerProps,
}: MessageComponentProps): JSX.Element => {
  const uid = useId().replace(/[:]/g, '');
  const iconId = `info-icon-${uid}`;

  return (
    <div {...containerProps} className={containerProps?.className ?? 'flex items-center'}>
      <Message text={messageText} />
    </div>
  );
};

export default MessageComponent;

import { Tooltip } from 'primereact/tooltip';
import React, { useId } from 'react';

interface ToolTipComponentProps {
  tooltipText: string;
  containerProps?: any;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

const ToolTipComponent = ({
  tooltipText,
  containerProps,
  position = 'top',
}: ToolTipComponentProps): JSX.Element => {
  const uid = useId().replace(/[:]/g, '');
  const iconId = `info-icon-${uid}`;

  return (
    <div {...containerProps} className={containerProps?.className ?? 'flex items-center'}>
      <Tooltip
        target={`#${iconId}`}
        position={position}

        pt={{
          text: {
            className:
              'bg-gray-100 text-gray-900 px-2 py-1 rounded shadow border border-gray-200',
          },
        }}
      />

      <span
        id={iconId}
        className="pi pi-question-circle text-gray-600 cursor-pointer ml-2"
        style={{ fontSize: '1.2rem' }}
        tabIndex={0}
        data-pr-tooltip={tooltipText}
        data-pr-position={position}
      />
    </div>
  );
};

export default ToolTipComponent;

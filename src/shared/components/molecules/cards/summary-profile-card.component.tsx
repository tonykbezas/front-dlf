import SvgIconsSprite from '@atoms/icons/svg-icons-sprite.component';
import {
  IDivElementProps,
  ILabelElementProps,
  ISpanElementProps,
} from '@interfaces/global.interface';
import { Avatar, AvatarProps } from 'primereact/avatar';
import { Button, ButtonProps } from 'primereact/button';

const SummaryProfileCardComponent = ({
  avatarContianerProps,
  avatarProps,
  summaryProfileCardComponentContianerProps,
  profileMenuButton,
  nameProfileProps,
  nameProfileText,
  rolProfileProps,
  rolProfileText,
  hideProfileMenuButton,
}: {
  summaryProfileCardComponentContianerProps?: IDivElementProps;
  avatarContianerProps?: IDivElementProps;
  avatarProps?: AvatarProps;
  profileMenuButton?: ButtonProps;
  nameProfileProps?: ISpanElementProps;
  nameProfileText?: string;
  rolProfileProps?: ILabelElementProps;
  rolProfileText?: string;
  hideProfileMenuButton?: boolean;
}): JSX.Element => {
  return (
    <div
      {...summaryProfileCardComponentContianerProps}
      className={
        summaryProfileCardComponentContianerProps?.className ??
        'flex justify-between gap-4 h-16 py-1 px-2 '
      }
    >
      <div
        {...avatarContianerProps}
        className={
          (hideProfileMenuButton ? 'cursor-pointer ' : '') +
          (avatarContianerProps?.className ?? 'flex flex-row gap-4 justify-center items-center')
        }
        onClick={() => {
          hideProfileMenuButton && console.log('Click avatar');
        }}
      >
        <Avatar
          {...avatarProps}
          className={avatarProps?.className ?? 'w-12 h-12'}
          image={avatarProps?.image ?? 'https://cdn-icons-png.flaticon.com/512/64/64572.png'}
          shape={avatarProps?.shape ?? 'circle'}
        />
        <div className="profile-summary-card flex flex-col h-full justify-center z-1">
          <span
            {...nameProfileProps}
            className={nameProfileProps?.className ?? 'font-bold overflow-auto min-w-max'}
          >
            {nameProfileText || 'Invitado'}
          </span>
          <span
            {...rolProfileProps}
            className={rolProfileProps?.className ?? 'text-sm overflow-auto min-w-max'}
          >
            {rolProfileText || 'Invitado'}
          </span>
        </div>
      </div>

      {!hideProfileMenuButton && (
        <Button
          {...profileMenuButton}
          className={profileMenuButton?.className ?? 'primary-button p-1 py-2'}
        >
          <SvgIconsSprite id={`icon-menu-points`} />
        </Button>
      )}
    </div>
  );
};

export default SummaryProfileCardComponent;

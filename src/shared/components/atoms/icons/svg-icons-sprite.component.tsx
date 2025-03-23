import { SvgIconsSpriteProps } from './icons.interfaces';

const SvgIconsSprite = ({ id, width = 24, height = 24, className }: SvgIconsSpriteProps) => {
  return (
    <svg width={width} height={height} className={className}>
      <use xlinkHref={`#${id}`} />
    </svg>
  );
};

export default SvgIconsSprite;

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

// Усі іконки лежать у public/sprite.svg як <symbol id="icon-<name>">
export default function Icon({ name, size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} aria-hidden="true">
      <use href={`${import.meta.env.BASE_URL}sprite.svg#icon-${name}`} />
    </svg>
  );
}

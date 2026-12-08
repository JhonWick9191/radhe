import { useRadhe } from '../hooks/useRadhe';
import { useRouter } from '../hooks/useRouter';

/**
 * Reusable action button that triggers the global "राधे राधे" animation first,
 * then executes navigation (`to`) or the provided `onClick` callback.
 */
export default function Button({
  children,
  to,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  onClick,
  ...rest
}) {
  const { navigate } = useRouter();
  const { triggerRadhe } = useRadhe();

  const variantClass = `btn--${variant}`;
  const sizeClass = size === 'sm' ? 'btn--sm' : '';
  const combinedClassName = ['btn', variantClass, sizeClass, className]
    .filter(Boolean)
    .join(' ');

  const handleAction = (event) => {
    triggerRadhe(event.currentTarget);

    if (to) {
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }
      event.preventDefault();
      if (onClick) onClick(event);
      navigate(to);
      return;
    }

    if (onClick) {
      onClick(event);
    }
  };

  if (to) {
    return (
      <a href={to} className={combinedClassName} onClick={handleAction} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={combinedClassName} onClick={handleAction} {...rest}>
      {children}
    </button>
  );
}

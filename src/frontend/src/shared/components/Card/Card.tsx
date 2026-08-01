import type { HTMLAttributes } from 'react';
import styles from './Card.module.scss';

type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: 'default' | 'accent' | 'muted';
};

const Card = ({ className = '', children, variant = 'default', ...props }: CardProps) => {
  const variantClass = variant === 'accent' ? styles.accent : variant === 'muted' ? styles.muted : '';

  return (
    <div className={`${styles.card} ${variantClass} ${className}`.trim()} {...props}>
      {children}
    </div>
  );
};

export default Card;

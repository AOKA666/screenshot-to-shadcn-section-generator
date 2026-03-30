import * as React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
};

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  const base = `btn ${variant === 'primary' ? 'btn-primary' : 'btn-secondary'} ${className}`.trim();
  return <button className={base} {...props} />;
}

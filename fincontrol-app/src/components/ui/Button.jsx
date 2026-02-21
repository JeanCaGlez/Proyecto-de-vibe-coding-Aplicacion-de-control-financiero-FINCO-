import './Button.css';

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    onClick,
    disabled = false,
    type = 'button',
    className = '',
    icon: Icon,
}) {
    return (
        <button
            type={type}
            className={`btn btn--${variant} btn--${size} ${className}`}
            onClick={onClick}
            disabled={disabled}
        >
            {Icon && <Icon size={size === 'sm' ? 14 : 18} />}
            {children}
        </button>
    );
}

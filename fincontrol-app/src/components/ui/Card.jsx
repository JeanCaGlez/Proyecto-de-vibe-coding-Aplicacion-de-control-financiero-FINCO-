import './Card.css';

export default function Card({ children, className = '', title, subtitle, headerRight, noPadding = false }) {
    return (
        <div className={`card ${noPadding ? 'card--no-padding' : ''} ${className}`}>
            {(title || headerRight) && (
                <div className="card__header">
                    <div>
                        {title && <h3 className="card__title">{title}</h3>}
                        {subtitle && <p className="card__subtitle">{subtitle}</p>}
                    </div>
                    {headerRight && <div className="card__header-right">{headerRight}</div>}
                </div>
            )}
            <div className={`card__body ${noPadding ? '' : 'card__body--padded'}`}>
                {children}
            </div>
        </div>
    );
}

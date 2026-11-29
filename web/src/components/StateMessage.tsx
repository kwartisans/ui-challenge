interface StateMessageProps {
    title: string
    description?: string
    actionLabel?: string // when given together with onAction, a button is shown (used for Retry)
    onAction?: () => void
}

// Reused for the error state (with Retry button) and the empty state (without button).
export function StateMessage({ title, description, actionLabel, onAction }: StateMessageProps) {
    return (
        <div className="state" role="status">
            <h2 className="state__title">{title}</h2>
            {description && <p className="state__text">{description}</p>}
            {actionLabel && onAction && (
                <button type="button" className="state__button" onClick={onAction}>
                    {actionLabel}
                </button>
            )}
        </div>
    )
}
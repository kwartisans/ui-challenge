import type { ReactNode } from 'react'

interface AppHeaderProps {
    children: ReactNode // the search field is passed in, so the header stays generic
}

// Dark blue top band: logo + app name + subtitle, then whatever is passed as children.
export function AppHeader({ children }: AppHeaderProps) {
    return (
        <header className="header">
            <div className="header__inner">
                <div className="brand">
                    <div className="brand__logo" aria-hidden="true">M</div>
                    <div>
                        <p className="brand__name">Mbaza Ubutabera</p>
                        <p className="brand__sub">Legal topics</p>
                    </div>
                </div>
                {children}
            </div>
        </header>
    )
}
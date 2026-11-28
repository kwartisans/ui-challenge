import type { ReactNode } from 'react'
import './Header.css'

interface HeaderProps {
  children: ReactNode
}

export function Header({ children }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__identity">
          <div className="header__avatar" aria-hidden="true">
            M
          </div>
          <div>
            <h1 className="header__name">Mbaza Ubutabera</h1>
            <p className="header__subtitle">Legal topics</p>
          </div>
        </div>
        {children}
      </div>
    </header>
  )
}
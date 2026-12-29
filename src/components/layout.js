import * as React from 'react'
import { Link, useStaticQuery, graphql } from 'gatsby'
import { useLocation } from '@reach/router'
import {
  container,
  heading,
  navLinks,
  navLinkItem,
  navLinkText,
  siteTitle,
  siteTitleLink,
  header,
  heroContainer,
  heroHeader,
  heroTitleHidden
} from './layout.module.css'
import TransitionLink from 'gatsby-plugin-transition-link'
import TypingText from './typingtext.js'
import { useEffect, useState, useRef } from 'react';


const Layout = ({ pageTitle, variant, children }) => {
  const isHero = variant === 'hero'

  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { setHydrated(true); }, []);

  const location = useLocation()
  const pathname = typeof window !== 'undefined' && location?.pathname
    ? location.pathname
    : '';
  const cleanPath = pathname.replace(/\/$/, '') // location.pathname
  const data = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          title
        }
      }
    }
  `)  
  const full = `${data.site.siteMetadata.title}${cleanPath}`
  return (
    <div className={isHero ? heroContainer : container}>
      <header className={isHero ? `${header} ${heroHeader}` : header}>
        {/* On the home page the title is hidden but still takes up space, so the nav stays exactly where it is on other pages */}
        <h1 className={isHero ? `${siteTitle} ${heroTitleHidden}` : siteTitle} aria-hidden={isHero || undefined}>
          <TransitionLink to="/" className={siteTitleLink}>
            {full ? (
              <TypingText key={cleanPath} text={full} />
            ) : null}
          </TransitionLink>
        </h1>

        <nav>
          <ul className={navLinks}>
            <li className={navLinkItem}>
              <TransitionLink to="/about" className={navLinkText}>
                About
              </TransitionLink>
            </li>
            <li className={navLinkItem}>
              <TransitionLink to="/projects" className={navLinkText}>
                Projects
              </TransitionLink>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        {children}
      </main>
    </div>
  )
}

export default Layout
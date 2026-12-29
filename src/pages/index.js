import * as React from "react"
import Layout from '../components/layout'
import Seo from '../components/seo'
import Threads from '../components/Threads'
import TypingText from '../components/typingtext'
import * as styles from './index.module.css'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

const IndexPage = () => {
  return (
    <Layout variant="hero">
      <section className={styles.hero}>
        <Threads
          className={styles.threads}
          color="rgb(137, 102, 147)"
          lineCount={70}
          thickness={0.6}
          softness={1.3}
          amplitude={1.5}
          distance={0.4}
          waves={1.05}
          speed={0.5}
          split={0.04}
          fray={0.5}
          angle={25}
          taper={0.85}
          brightness={1}
          parting={0.3}
          opacity={0.8}
          enableMouseInteraction
        />
        <div className={styles.content}>
          <h1 className={styles.name}>
            DANIELLE ZUMI
            <br />
            RIEKSE
          </h1>
          <p className={styles.tagline}>
            <TypingText text="physics + computer science @ UChicago" />
          </p>
          <p className={styles.blurb}>Hi! I'm a current third year pursuing a career in AMO and aerospace and trying to learn something while I'm at it.</p>
          <span className={styles.socials}>
            <a
              className={styles.iconLink}
              href="https://github.com/dzriekse"
              aria-label="GitHub (opens in new tab)"
              target="_blank" rel="noopener noreferrer"
            >
              <FaGithub className={styles.icon} />
            </a>
            <a
              className={styles.iconLink}
              href="https://www.linkedin.com/in/danielle-riekse-948177209/"
              aria-label="LinkedIn (opens in new tab)"
              target="_blank" rel="noopener noreferrer"
            >
              <FaLinkedin className={styles.icon} />
            </a>
            <a
              className={styles.iconLink}
              href="mailto:dzriekse@uchicago.edu"
              aria-label="Email"
            >
              <FaEnvelope className={styles.icon} />
            </a>
          </span>
        </div>
      </section>
    </Layout>
  )
}

export const Head = () => <Seo title="Landing" />

export default IndexPage

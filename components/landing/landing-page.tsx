"use client";

import SplitText from "@/components/ui/SplitText";
import Link from "next/link";
import styles from "./landing-page.module.css";

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m12 2 1.8 7.2L21 12l-7.2 1.8L12 21l-1.8-7.2L3 12l7.2-2.8L12 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" fill="currentColor" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4.2 10h11.6m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChatPreview() {
  return (
    <div className={styles.chatCard} aria-label="Preview of an AI chat interface">
      <div className={styles.chatHeader}>
        <div className={styles.assistantIdentity}>
          <span className={styles.assistantAvatar}><SparkleIcon /></span>
          <span>
            <strong>Nova assistant</strong>
            <small><i /> Online and ready</small>
          </span>
        </div>
        <button className={styles.moreButton} type="button" aria-label="More chat options">···</button>
      </div>

      <div className={styles.chatBody}>
        <p className={styles.timestamp}>TODAY, 9:41 AM</p>
        <div className={styles.assistantMessage}>
          <span className={styles.miniAvatar}><SparkleIcon /></span>
          <p>Hi Alex! What are you working on today?</p>
        </div>
        <div className={styles.userMessage}>
          <p>Help me turn a big idea into a clear plan.</p>
        </div>
        <div className={styles.assistantMessage}>
          <span className={styles.miniAvatar}><SparkleIcon /></span>
          <div className={styles.answer}>
            <p>Absolutely. Let’s make it feel manageable.</p>
            <div className={styles.planCard}>
              <span className={styles.planLabel}>A GOOD PLACE TO START</span>
              <strong>Break it into three small steps</strong>
              <ol>
                <li><span>01</span> Define the outcome</li>
                <li><span>02</span> Pick your first milestone</li>
                <li><span>03</span> Decide what to do today</li>
              </ol>
            </div>
            <div className={styles.feedback}>Was this helpful? <span>♡</span> <span>↗</span></div>
          </div>
        </div>
      </div>

      <div className={styles.composer}>
        <span>Ask Nova anything...</span>
        <button type="button" aria-label="Send message"><ArrowIcon /></button>
      </div>
      <p className={styles.disclaimer}>A little help for your next big thing.</p>
    </div>
  );
}

export default function LandingPage() {
  return (
    <main className={styles.page}>
      <div className={styles.ambient} aria-hidden="true">
        <span className={styles.glowOne} />
        <span className={styles.glowTwo} />
      </div>

      <header className={styles.nav}>
        <a className={styles.brand} href="#" aria-label="Nova home">
          <span className={styles.brandMark}><SparkleIcon /></span>
          <span>nova<span className={styles.brandDot}>.</span></span>
        </a>
        <nav className={styles.navLinks} aria-label="Main navigation">
          <a href="#why-nova">Why Nova</a>
          <a href="#preview">Preview</a>
        </nav>
        <Link className={styles.navCta} href="/chat">Open assistant <ArrowIcon /></Link>
      </header>

      <section className={styles.hero} id="why-nova">
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}><span /> YOUR THOUGHTS, WITH ROOM TO GROW</div>
          <SplitText
            text="A little more clarity. A lot more you."
            className={styles.headline}
            tag="h1"
            delay={32}
            duration={0.75}
            ease="power3.out"
            splitType="words"
            from={{ opacity: 0, y: 28 }}
            to={{ opacity: 1, y: 0 }}
            trigger="load"
            color="currentColor"
            accentColor="currentColor"
            onLetterAnimationComplete={() => {}}
          />
          <p className={styles.description}>
            Meet the AI sidekick that helps you find your next step, untangle your thoughts, and make space for the ideas you care about.
          </p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryButton} href="/chat">Try the assistant <ArrowIcon /></Link>
            <span className={styles.noPressure}>No pressure. Just possibilities.</span>
          </div>
          <div className={styles.trustNote}>
            <span className={styles.avatarStack}><i>N</i><i>A</i><i>J</i></span>
            <span>Made for curious minds, everywhere</span>
          </div>
        </div>

        <div className={styles.previewWrap} id="preview">
          <div className={styles.previewAura} aria-hidden="true" />
          <div className={styles.previewLabel}><span /> A PEEK INSIDE</div>
          <ChatPreview />
          <div className={styles.floatingNote}>
            <span className={styles.noteIcon}><SparkleIcon /></span>
            <span><strong>Start anywhere</strong><small>There’s no wrong question.</small></span>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>MAKE SPACE FOR YOUR NEXT IDEA</span>
        <span className={styles.footerLine} />
        <span>YOUR THOUGHTS, IN GOOD COMPANY <b>✳</b></span>
      </footer>
    </main>
  );
}

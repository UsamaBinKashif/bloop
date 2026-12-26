import { useEffect, useState } from "react";
import { add, Toaster } from "bloop-toast";
import { Button, ButtonLink, Roll } from "./Button";
import { faqs, features, usage } from "./content";
import { demos, poke, runThree } from "./demos";
import { Mascot } from "./Mascot";
import { setMuted } from "./sound";
import { useAnimations } from "./useAnimations";
import { useSounds } from "./useSounds";

const links = [
  { href: "#features", label: "Features" },
  { href: "#demo", label: "Demo" },
  { href: "#code", label: "Code" },
  { href: "#faq", label: "FAQ" },
];

// Desktop shows the links in the bar. Small screens put them in a menu.
function Nav() {
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(true);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function toggleSound() {
    setMuted(sound);
    setSound(!sound);
  }

  const items = links.map((link) => (
    <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
      <Roll>{link.label}</Roll>
    </a>
  ));

  return (
    <>
      <header className="nav">
        <nav className="nav-links">{items}</nav>
        <a className="logo" href="#top">bloop</a>
        <div className="nav-actions">
          <button className="sound" onClick={toggleSound} aria-label="Sound" aria-pressed={sound}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9h3l5-4v14l-5-4H4z" />
              <path d={sound ? "M15.5 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" : "M16 9.5l5 5M21 9.5l-5 5"} />
            </svg>
          </button>
          <ButtonLink className="nav-cta" href="#demo" label="Try it" />
          <Button className="small menu-button" onClick={() => setOpen(!open)} aria-expanded={open} label={open ? "Close" : "Menu"} />
        </div>
      </header>
      <nav className={open ? "menu open" : "menu"} inert={!open}>
        {items}
      </nav>
    </>
  );
}

function Code() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(usage);
    } catch {
      add("Could not copy the code", "error");
      return;
    }
    add("Code copied", "success");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="code reveal">
      <Button className="small" onClick={copy} label={copied ? "Copied" : "Copy"} />
      <pre>
        <code>{usage}</code>
      </pre>
    </div>
  );
}

export default function App() {
  useAnimations();
  useSounds();

  return (
    <>
      <div className="loader" aria-hidden="true">
        <Mascot />
        <strong className="loader-number">0%</strong>
      </div>

      <Nav />

      <main id="top">
        <section className="hero">
          <p className="eyebrow hero-fade">
            <b>bloop-toast</b> React toast library
          </p>
          <div className="headline">
            <h1>
              {["Every task", "gets its", "own toast"].map((line) => (
                <span className="mask" key={line}>
                  <span className="line">{line}</span>
                </span>
              ))}
            </h1>
            <button className="cursor-tag top tag-pop" onClick={() => add("Photo uploaded", "success")}>
              <span>Upload done</span>
            </button>
            <button className="cursor-tag bottom tag-pop" onClick={() => add("Could not send invite", "error")}>
              <span>Invite failed</span>
            </button>
          </div>
          <div className="hero-row">
            <p className="hero-fade">Uploads, saves and invites run side by side, each with its own toast.</p>
            <button className="run-card hero-fade" onClick={runThree}>
              <span>
                <small>Live demo</small>
                Run three tasks
              </span>
              <b aria-hidden="true">▶</b>
            </button>
            <div className="mascot-wrap">
              <button className="poke float" onClick={poke} aria-label="Poke the toast">
                <Mascot />
              </button>
              <span className="hint">Poke me</span>
            </div>
          </div>
        </section>

        <section className="about">
          <p>
            Apps often do several things at once. If every message shares one spot, the important one gets lost. bloop
            gives each task its own toast and keeps it there until the task ends.
          </p>
        </section>

        <section id="features">
          <h2 className="title">What it does</h2>
          <div className="cards">
            {features.map((feature) => (
              <article className="card" key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="demo" className="demo">
          <h2 className="title">Try it</h2>
          <p className="lead reveal">Each type has its own colour, icon and sound.</p>
          <div className="actions reveal">
            {demos.map((demo) => (
              <Button data-type={demo.type} key={demo.label} onClick={demo.run} label={demo.label} />
            ))}
          </div>
        </section>

        <section id="code">
          <h2 className="title">Usage</h2>
          <Code />
        </section>

        <section id="faq">
          <h2 className="title">Questions</h2>
          <div className="faqs">
            {faqs.map((faq) => (
              <details className="reveal" name="faq" key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <button className="poke" onClick={poke} aria-label="Poke the toast">
          <Mascot />
        </button>
        <ButtonLink href="#demo" label="Try the demo" />
        <strong className="wordmark" aria-hidden="true">bloop</strong>
      </footer>

      <div className="toasts" aria-live="polite">
        <Toaster />
      </div>
    </>
  );
}

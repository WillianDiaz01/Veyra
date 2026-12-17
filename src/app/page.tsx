import Link from "next/link";
import CurrentYear from "./components/CurrentYear";
import Image from "next/image";
import { Suspense } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "../lib/supabase/server";
import { logoutAction } from "./logout-action";

type HomeProps = {
  searchParams: Promise<{ logoutError?: string | string[] }>;
};

export const instant = false;

function getDisplayName(user: User) {
  const fullName = user.user_metadata?.full_name;
  if (typeof fullName === "string" && fullName.trim()) return fullName.trim();

  const emailName = user.email?.split("@")[0]?.trim();
  return emailName || "Creator";
}

export default async function Home({ searchParams }: HomeProps) {
  const supabase = await createClient();
  const [{ data: { user } }, query] = await Promise.all([
    supabase.auth.getUser(),
    searchParams,
  ]);
  const displayName = user ? getDisplayName(user) : "";
  const logoutFailed = query.logoutError === "1";

  return (
    <main>
      {/* NAVIGATION */}
      <header className="navbar">
        <Link href="/" className="brand">
         <Image
          src="/images/veyra-logo.png"
         alt="VEYRA by CHBW"
         width={80}
          height={80}
          priority
          className="brand-logo"
  />
</Link>

        <nav className="nav-links">
          <Link href="#features">Features</Link>
          <Link href="#about">About</Link>
          <Link href="#community">Community</Link>
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <details className="account-menu">
                <summary
                  className="account-menu-trigger"
                  aria-label={`Account menu for ${displayName}`}
                >
                  <span className="account-avatar" aria-hidden="true">
                    {displayName.charAt(0).toUpperCase()}
                  </span>
                  <span className="account-menu-name">{displayName}</span>
                  <span className="account-menu-caret" aria-hidden="true">⌄</span>
                </summary>
                <div className="account-menu-panel">
                  <span className="account-menu-greeting">Signed in as</span>
                  <span className="account-menu-fullname">{displayName}</span>
                  <form action={logoutAction}>
                    <button type="submit" className="account-menu-logout">Log out</button>
                  </form>
                </div>
              </details>
              <span className="button button-dark account-welcome">
                Welcome, {displayName}
              </span>
            </>
          ) : (
            <>
              <Link href="/login" className="login-link">
                Log in
              </Link>
              <Link href="/signup" className="button button-dark">
                Get started <span>↗</span>
              </Link>
            </>
          )}
        </div>
      </header>

      {logoutFailed && (
        <p className="logout-feedback" role="alert">
          We couldn&apos;t log you out. Please try again.
        </p>
      )}

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            THE CREATIVE SPACE BY CHBW
          </div>

          <h1>
            Your imagination.
            <br />
            <span>Without limits.</span>
          </h1>

          <p className="hero-description">
            A new space for ideas to take shape. Draw, paint, design,
            edit and create without boundaries. Everything you need
            to bring your imagination to life.
          </p>

          <div className="hero-actions">
            {!user && (
              <Link href="/signup" className="button button-purple">
                Start creating <span>↗</span>
              </Link>
            )}

            <Link href="#features" className="text-link">
              Explore Veyra <span>↓</span>
            </Link>
          </div>

          <div className="hero-note">
            <span>✳</span> Built for every kind of creative mind.
          </div>
        </div>

        {/* CREATIVE WORKSPACE PREVIEW */}
        <div className="hero-visual">
          <div className="workspace-window">
            <div className="workspace-topbar">
              <div className="window-controls">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span className="workspace-title">Untitled Project — Veyra</span>

              <span className="workspace-save">All changes saved</span>
            </div>

            <div className="workspace-body">
              <aside className="workspace-toolbar">
                <span className="tool active">✳</span>
                <span className="tool">✎</span>
                <span className="tool">◯</span>
                <span className="tool">▱</span>
                <span className="tool">⌁</span>
                <span className="tool">T</span>
                <span className="tool">◐</span>
              </aside>

              <div className="workspace-canvas">
                <div className="artwork">
                  <div className="artwork-circle"></div>
                  <div className="artwork-shape"></div>
                  <div className="artwork-line"></div>
                  <span className="artwork-label">FORM & EXPRESSION</span>
                  <span className="artwork-number">01</span>
                </div>
              </div>

              <aside className="workspace-panel">
                <div className="panel-heading">LAYERS</div>

                <div className="layer active-layer">
                  <span className="layer-icon">◈</span>
                  <span>Artwork</span>
                </div>

                <div className="layer">
                  <span className="layer-icon">◈</span>
                  <span>Shapes</span>
                </div>

                <div className="layer">
                  <span className="layer-icon">◈</span>
                  <span>Background</span>
                </div>

                <div className="panel-divider"></div>

                <div className="panel-heading">COLOURS</div>

                <div className="colour-swatches">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </aside>
            </div>

            <div className="workspace-bottom">
              <span>100%</span>
              <span>1920 × 1080 px</span>
              <span>RGB Colour</span>
            </div>
          </div>

          <div className="floating-label floating-label-one">
            <span>✳</span> Creative freedom
          </div>

          <div className="floating-label floating-label-two">
            <span className="floating-dot"></span> Your workspace, your rules.
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip">
        <p>ONE CREATIVE SPACE.</p>
        <span></span>
        <p>ENDLESS POSSIBILITIES.</p>
        <span></span>
        <p>BUILT FOR YOU.</p>
      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">
        <div className="section-heading">
          <div>
            <div className="eyebrow">WHAT YOU CAN DO</div>
            <h2>
              Everything you need.
              <br />
              <span>Room to do more.</span>
            </h2>
          </div>

          <p>
            Your ideas shouldn&apos;t be limited by the tools you use.
            Veyra brings different creative disciplines together
            in one flexible environment.
          </p>
        </div>

        <div className="features-grid">
          <article className="feature-card feature-card-large">
            <div className="feature-visual drawing-visual">
              <div className="drawing-circle"></div>
              <div className="drawing-stroke"></div>
              <div className="drawing-spark">✳</div>
            </div>

            <div className="feature-info">
              <span className="feature-number">01 / CREATE</span>
              <h3>Digital drawing & painting</h3>
              <p>
                Express yourself with custom brushes, natural strokes,
                layers and tools designed for creativity.
              </p>
            </div>
          </article>

          <article className="feature-card">
            <div className="feature-visual editing-visual">
              <div className="editing-frame">
                <div></div>
                <span>EDIT</span>
              </div>
            </div>

            <div className="feature-info">
              <span className="feature-number">02 / TRANSFORM</span>
              <h3>Advanced editing</h3>
              <p>
                Transform images, experiment with compositions
                and refine your visual ideas.
              </p>
            </div>
          </article>

          <article className="feature-card">
            <div className="feature-visual workspace-visual">
              <div className="mini-window">
                <span></span>
                <span></span>
                <span></span>
                <div className="mini-window-content"></div>
              </div>
            </div>

            <div className="feature-info">
              <span className="feature-number">03 / PERSONALISE</span>
              <h3>Your workspace</h3>
              <p>
                Customise your tools, panels, shortcuts and
                environment to match the way you work.
              </p>
            </div>
          </article>

          <article className="feature-card">
            <div className="feature-visual freedom-visual">
              <div className="freedom-shape shape-one"></div>
              <div className="freedom-shape shape-two"></div>
              <div className="freedom-shape shape-three"></div>
            </div>

            <div className="feature-info">
              <span className="feature-number">04 / EXPLORE</span>
              <h3>Creative freedom</h3>
              <p>
                Explore different creative disciplines in one
                connected creative ecosystem.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="about-decoration">V.</div>

        <div className="about-content">
          <div className="eyebrow">A DIFFERENT KIND OF CREATIVE SPACE</div>

          <h2>
            Creativity doesn&apos;t
            <br />
            follow a <span>template.</span>
          </h2>

          <p>
            We believe creative tools should adapt to the people
            who use them, not the other way around.
          </p>

          <p>
            Veyra is being built to give creators the freedom,
            flexibility and tools to work the way they imagine.
          </p>

          <span className="about-signature">VEYRA — BY CHBW</span>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="community-section" id="community">
        <div className="eyebrow">YOUR IDEAS BELONG HERE</div>

        <h2>
          Make something
          <br />
          <span>extraordinary.</span>
        </h2>

        <p>
          Your next creative journey starts with an idea.
          Give it a space to grow.
        </p>

        {!user && (
          <Link href="/signup" className="button button-light">
            Get started with Veyra <span>↗</span>
          </Link>
        )}

        <div className="community-decoration">✳</div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div className="brand footer-brand">
            <span className="brand-name">VEYRA</span>
            <span className="brand-by">BY CHBW</span>
          </div>

          <p>Creative without limits.</p>

          <div className="footer-links">
            <Link href="#features">Features</Link>
            <Link href="#about">About</Link>
            <Link href="#community">Community</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
           &copy;{" "}
             <Suspense fallback="2026">
               <CurrentYear />
              </Suspense>{" "}
                VEYRA. A CHBW product.
          </span>
          <span>MADE FOR THE IMAGINATION.</span>
        </div>
      </footer>
    </main>
  );
}

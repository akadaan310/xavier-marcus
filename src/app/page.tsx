"use client";

import { useState } from "react";
import Modal from "@/components/Modal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  return (
    <main>
      {/* ══ 1. HERO ══════════════════════════════════════════════════ */}
      <section id="hero">
        <div className="hero-bg-number" aria-hidden="true">88</div>
        <div className="container hero-inner">
          <p className="hero-eyebrow">Driven by Performance</p>
          <h1 className="hero-name">
            <span>Xavier</span>
            <span>Marcus</span>
          </h1>
          <p className="hero-tagline">
            Coach
            <span className="hero-tagline-dot" aria-hidden="true"></span>
            Athlete
            <span className="hero-tagline-dot" aria-hidden="true"></span>
            Entrepreneur
          </p>
          <div className="hero-cta">
            <a href="#cta" onClick={openModal} className="btn btn-primary">Work With Me</a>
            <a href="#about" className="btn btn-ghost">Learn More</a>
          </div>
        </div>
        <div className="scroll-hint" aria-hidden="true">
          <div className="scroll-hint-line"></div>
          <span className="scroll-hint-text">Scroll</span>
        </div>
      </section>

      {/* ══ 2. IDENTITY STRIP ════════════════════════════════════════════ */}
      <div id="identity-strip">
        <div className="container">
          <div className="identity-strip-inner">
            <span className="identity-item">D1 Athlete</span>
            <span className="identity-divider" aria-hidden="true"></span>
            <span className="identity-item">NFL Free Agent</span>
            <span className="identity-divider" aria-hidden="true"></span>
            <span className="identity-item">Top 10 Fastest (LA)</span>
            <span className="identity-divider" aria-hidden="true"></span>
            <span className="identity-item">Life Coach & Mentor</span>
          </div>
        </div>
      </div>

      {/* ══ 3. ABOUT ══════════════════════════════════════════════════ */}
      <section id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-diptych r">
              <div className="about-img-wrap about-img-top">
                <img
                  src="/images/the_story1.jpg"
                  alt="Xavier Marcus on the field"
                  loading="lazy"
                />
              </div>
              <div className="about-img-wrap about-img-bottom">
                <img
                  src="/images/the_story2.jpg"
                  alt="Xavier Marcus — coach and mentor"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="r2">
              <p className="about-label">The Story</p>
              <h2 className="about-heading">Built<br />For High<br />Performance</h2>
              <div className="about-body">
                <p><strong>Excellence isn&apos;t a coincidence — it&apos;s a curriculum.</strong> Growing up in Louisiana, Xavier ranked among the Top 10 fastest athletes in the state, attracting national attention and over 30 Division I scholarship offers. He chose Nicholls State University, where he played four years of D1 football and trained alongside legends like Odell Beckham Jr., Jarvis Landry, Dak Prescott, and the Manning brothers.</p>
                <p>After pursuing professional football as an NFL free agent, Xavier transitioned into project management and entrepreneurship. He discovered that the same mindset that builds elite athletes — discipline over motivation, structure, and resilience — is exactly what builds successful leaders and thriving lives.</p>
                <p><strong>Today, Xavier helps high performers unlock their highest potential.</strong> His coaching is rooted in the principles of athletics, business, and raw life experience. Whether it&apos;s physical health or mental toughness, the standard remains the same: Success requires structure and purpose.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 4. SERVICES ══════════════════════════════════════════════════ */}
      <section id="services">
        <div className="container">
          <div className="section-header r">
            <p className="section-label">What I Offer</p>
            <h2 className="section-heading">The Work</h2>
          </div>
          <div className="services-grid">
            <a href="#cta" onClick={openModal} className="service-card r">
              <div className="service-icon"><div className="icon-circle"></div></div>
              <p className="service-name">1:1 Life Coaching</p>
              <p className="service-desc">Developing confidence, mental toughness, and direction. We build the daily habits and high-performance mindsets that allow you to stop coasting and start leading your life with purpose.</p>
              <span className="service-link">→ Get Started</span>
            </a>
            <a href="#cta" onClick={openModal} className="service-card r2">
              <div className="service-icon"><div className="icon-diagonal"></div></div>
              <p className="service-name">Performance Coaching</p>
              <p className="service-desc">Rooted in Xavier&apos;s background in Nursing and Dietetics, this integrates physical health and mental resilience. We treat the body as the engine for your ambition, not an afterthought.</p>
              <span className="service-link">→ Get Started</span>
            </a>
            <a href="#cta" onClick={openModal} className="service-card r3">
              <div className="service-icon">
                <div className="icon-chevron">
                  <span className="icon-chevron-line"></span>
                  <span className="icon-chevron-line"></span>
                </div>
              </div>
              <p className="service-name">Athlete Mentorship</p>
              <p className="service-desc">The ultimate playbook for the transition. We help former athletes leverage the discipline of the field to create results in business, leadership, and personal growth.</p>
              <span className="service-link">→ Learn More</span>
            </a>
          </div>
        </div>
      </section>

      {/* ══ 5. PULL QUOTE ══════════════════════════════════════════════════ */}
      <section id="quote">
        <div className="container">
          <div className="quote-layout r">
            <div className="quote-content">
              <p className="quote-text">The same mindset that builds elite athletes — discipline, structure, and resilience — also builds successful leaders.</p>
              <p className="quote-attr">— Xavier Marcus</p>
            </div>
            <div className="quote-portrait">
              <img
                src="/images/IMG_20260315_195809.jpg"
                alt="Xavier Marcus"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══ 5b. MID-PAGE CTA ══════════════════════════════════════════════ */}
      <section id="mid-cta">
        <div className="container">
          <div className="mid-cta-inner r">
            <p className="mid-cta-text">Discipline over motivation.<br />Consistency creates results.<br /><em>Lock in your legacy.</em></p>
            <a href="#cta" onClick={openModal} className="btn btn-primary">Work With Me</a>
          </div>
        </div>
      </section>

      {/* ══ 6. TESTIMONIALS ═══════════════════════════════════════════════ */}
      <section id="testimonials">
        <div className="container">
          <div className="section-header r">
            <p className="section-label">Client Results</p>
            <h2 className="section-heading">In Their Words</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card r">
              <p className="testimonial-quote">Xavier understands high-performance environments better than anyone I&apos;ve worked with. He helped me translate my athletic discipline into a business framework that doubled my output in six months.</p>
              <div className="testimonial-divider"></div>
              <p className="testimonial-name">Marcus T.</p>
              <p className="testimonial-descriptor">Former D1 Athlete · Business Leader</p>
            </div>
            <div className="testimonial-card r2">
              <p className="testimonial-quote">Xavier understands the science of high performance. His background in nursing and dietetics, combined with his NFL experience, provided me with a roadmap that completely transformed my daily habits and mental toughness.</p>
              <div className="testimonial-divider"></div>
              <p className="testimonial-name">Deja R.</p>
              <p className="testimonial-descriptor">Entrepreneur · Performance Client</p>
            </div>
            <div className="testimonial-card r3">
              <p className="testimonial-quote">Transitioning out of sports was the hardest challenge I faced. Xavier provided the structure and playbook I needed to find my new mission. He truly helps you unlock your highest potential.</p>
              <div className="testimonial-divider"></div>
              <p className="testimonial-name">Chris O.</p>
              <p className="testimonial-descriptor">Former Collegiate Athlete</p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 7. BOTTOM CTA ═════════════════════════════════════════════════ */}
      <section id="cta">
        <div className="container">
          <div style={{ textAlign: "center" }}>
            <h2 className="cta-heading r">Ready<br />To Build?</h2>
            <p className="cta-sub r">Xavier&apos;s mission is simple: Help you unlock your highest potential. We&apos;ll know in the first conversation whether we&apos;re a fit for the mission.</p>
            <button onClick={openModal} className="btn btn-primary btn-large r">Start The Conversation</button>
            <p className="cta-reassurance r">No contracts. No pressure. A conversation.</p>
          </div>
        </div>
      </section>

      {/* ══ 8. FOOTER ═════════════════════════════════════════════════════ */}
      <footer id="footer">
        <div className="container">
          <div className="footer-inner">
            <span className="footer-name">Xavier Marcus</span>
            <span className="footer-copy">© 2025 Xavier Marcus</span>
            <nav className="footer-socials">
              <a href="#" className="footer-social-link">Instagram</a>
              <a href="#" className="footer-social-link">LinkedIn</a>
              <a href="#" className="footer-social-link">Twitter</a>
            </nav>
          </div>
        </div>
      </footer>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}

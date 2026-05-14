import Link from "next/link";
import styles from "./landing.module.css";
import { ArrowRight, Globe, Users, Calendar, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <nav className={styles.nav}>
            <div className={styles.logo}>
              <Globe className={styles.logoIcon} size={28} />
              Uni Sphere
            </div>
            <div>
              <Link href="/auth/login" className="btn btn-primary">
                Login / Signup
              </Link>
            </div>
          </nav>
          
          <div className={styles.mainContent}>
            <div className={styles.grid}>
              <div className={styles.textContent}>
                <h1 className={styles.tagline}>
                  Your campus, <br />
                  <span>connected.</span>
                </h1>
                <p className={styles.description}>
                  The exclusive social network for university students. Discover events, share moments, and build a safer campus community together.
                </p>
                <div className={styles.actions}>
                  <Link href="/auth/login" className="btn btn-accent" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                    Join Your Campus <ArrowRight size={20} style={{ marginLeft: "8px" }} />
                  </Link>
                </div>
              </div>
              
              {/* App Mockup */}
              <div className={styles.mockupContainer}>
                <div className={styles.mockup}>
                  <div className={styles.mockupInner}>
                    <div className={styles.mockupHeader}>
                      <Globe size={20} color="var(--color-sunset-orange)" /> Feed
                    </div>
                    <div className={styles.mockupFeed}>
                      <div className={styles.mockupPost}>
                        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                          <div className={styles.mockupAvatar}></div>
                          <div style={{ flex: 1 }}>
                            <div className={styles.mockupText} style={{ width: "40%", marginBottom: "4px" }}></div>
                            <div className={styles.mockupText} style={{ width: "20%", opacity: 0.5 }}></div>
                          </div>
                        </div>
                        <div className={styles.mockupText} style={{ width: "100%", marginTop: "8px" }}></div>
                        <div className={styles.mockupText} style={{ width: "80%" }}></div>
                      </div>
                      
                      <div className={styles.mockupPost}>
                        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                          <div className={styles.mockupAvatar} style={{ background: "var(--color-aqua)" }}></div>
                          <div style={{ flex: 1 }}>
                            <div className={styles.mockupText} style={{ width: "50%", marginBottom: "4px" }}></div>
                            <div className={styles.mockupText} style={{ width: "30%", opacity: 0.5 }}></div>
                          </div>
                        </div>
                        <div className={styles.mockupText} style={{ width: "90%", height: "60px", marginTop: "8px" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Why Uni Sphere?</h2>
          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <ShieldCheck size={24} />
              </div>
              <h3>Verified Students Only</h3>
              <p>Sign up securely using your university email. A trusted environment with no outsiders.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon} style={{ backgroundColor: 'var(--color-sunset-orange)' }}>
                <Calendar size={24} />
              </div>
              <h3>Campus Events</h3>
              <p>Discover and host events. From club meetings to college fests, never miss out on campus life.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon} style={{ backgroundColor: 'var(--color-deep-blue)' }}>
                <Users size={24} />
              </div>
              <h3>Connect & Share</h3>
              <p>Post updates, share photos, and connect with peers from your classes and dorms.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Uni Sphere. Built for the modern student.</p>
        </div>
      </footer>
    </div>
  );
}

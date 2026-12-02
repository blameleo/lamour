import Image from 'next/image';
import ContactForm from './contact-form';
import SoapGallery from './soap-gallery';

function Wordmark() {
  return (
    <a className="wordmark" href="/" aria-label="L’Amour home">
      L’Amour<span>Soap</span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="preview-note" id="top">Private preview</div>
      <header className="site-header">
        <div className="shell header-inner">
          <Wordmark />
          <nav aria-label="Main navigation">
            <a href="#soaps">The soaps</a>
            <a href="#story">Our story</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">Perfume soap</p>
            <h1 id="hero-title">A little love<br /><em>in every wash.</em></h1>
            <p>Fragranced oval bars embossed with L’Amour, in boxed sets of three or six.</p>
            <a className="primary-link" href="#soaps">Explore the collection</a>
          </div>
          <figure className="hero-image">
            <Image
              src="/assets/six-bar-set.jpg"
              alt="L’Amour six-bar perfume soap box with an embossed pink bar beside it"
              width={1024}
              height={1024}
              loading="eager"
              fetchPriority="high"
            />
          </figure>
        </section>

        <section className="collection" id="soaps" aria-labelledby="collection-title">
          <div className="shell">
            <div className="section-heading">
              <h2 id="collection-title">The soap collection</h2>
            </div>
            <SoapGallery />
          </div>
        </section>

        <div className="shell closing-grid">
          <section className="story" id="story" aria-labelledby="story-title">
            <p className="eyebrow">Our story</p>
            <h2 id="story-title">Meet L’Amour.</h2>
            <p>L’Amour is a new soap business with a soft spot for everyday rituals. We started with something simple you reach for every day. A bar of soap you’re happy to see by the sink.</p>
          </section>
          <section className="care" id="care" aria-labelledby="care-title">
            <p className="eyebrow">Soap care</p>
            <h2 id="care-title">Give your bar a breather.</h2>
            <p>Set your soap on a dish that drains so it can dry between washes. Keep it out of standing water to help it last longer.</p>
          </section>
        </div>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="shell contact-inner">
            <div className="contact-intro">
              <h2 id="contact-title">Say hello.</h2>
              <p>Have a question about our soaps, choosing a gift, or an order? We’d love to hear from you.</p>
              <div className="contact-details">
                <h3>Contact details <span>(placeholders)</span></h3>
                <dl>
                  <div>
                    <dt>Email</dt>
                    <dd>hello@lamour.example</dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>(000) 000-0000</dd>
                  </div>
                  <div>
                    <dt>Address</dt>
                    <dd>123 Example Street<br />Example City, 00000</dd>
                  </div>
                </dl>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <div className="footer-main">
            <div className="footer-brand">
              <Wordmark />
              <p>Perfume soap in boxed sets of three or six embossed bars.</p>
            </div>
            <nav className="footer-nav" aria-label="Footer navigation">
              <h2>Explore L’Amour</h2>
              <ul>
                <li><a className="footer-link" href="#soaps">Soap collection</a></li>
                <li><a className="footer-link" href="#story">Our story</a></li>
                <li><a className="footer-link" href="#care">Soap care</a></li>
              </ul>
            </nav>
            <div className="footer-contact">
              <h2>Get in touch</h2>
              <a className="footer-link" href="#contact">Contact form</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getUTCFullYear()} L’Amour</p>
            <a className="footer-link" href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}

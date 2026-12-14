import Image from 'next/image';
import crest from '../images/pe logo.jpeg';
import students from '../images/pe-img-enhanced.png';
import classroom from '../images/pe-formal-enhanced.png';
import schoolLife from '../images/pe-kids-enhanced.png';

const pillars = [
  ['01', 'Academic excellence', 'Curiosity, effort and a lifelong love of learning.'],
  ['02', 'Character', 'Integrity and respect in the choices we make.'],
  ['03', 'Leadership', 'Confidence to take responsibility and serve others.'],
  ['04', 'Sport', 'Discipline, teamwork and the joy of giving your best.'],
  ['05', 'Culture', 'A place for creativity, expression and shared traditions.'],
  ['06', 'Brotherhood', 'Friendship and belonging across generations.'],
];

export default function Home() {
  return (
    <main className="pe-landing">
      <header className="pe-header">
        <a className="pe-brand" href="#home" aria-label="Prince Edward School home">
          <Image src={crest} alt="Prince Edward School crest" priority />
          <span><b>PRINCE EDWARD</b><small>SCHOOL · HARARE</small></span>
        </a>
        <nav className="pe-nav" aria-label="Main navigation">
          <a href="#school">Our school</a>
          <a href="#pillars">Our pillars</a>
          <a href="#life">School life</a>
          <a href="#admissions">Admissions</a>
        </nav>
        <a className="pe-portal" href="/login">Staff portal <span>↗</span></a>
      </header>

      <section className="pe-hero" id="home">
        <Image src={schoolLife} alt="Prince Edward students celebrating together" fill priority sizes="100vw" className="pe-hero-image" />
        <div className="pe-hero-overlay" />
        <div className="pe-hero-copy">
          <p className="pe-eyebrow"><i /> HARARE · ZIMBABWE <i /></p>
          <h1>PRINCE EDWARD<br /><span>SCHOOL</span></h1>
          <p className="pe-hero-subtitle">A tradition of excellence. A future of possibility.</p>
          <a className="pe-hero-button" href="#school">DISCOVER OUR SCHOOL <span>↓</span></a>
        </div>
        <div className="pe-hero-note"><Image src={crest} alt="" width={44} height={44} /><span>TOT FACIENDA<br />PARUM FACTUM</span></div>
        <a className="pe-scroll" href="#school">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <section className="pe-mission" id="school">
        <p className="pe-kicker">A SCHOOL FOR BOYS · HARARE</p>
        <h2>Learning with purpose.<br /><em>Growing into good men.</em></h2>
        <p>Prince Edward School brings learning, sport, culture and service together in one community. Here, each boy is encouraged to think boldly, act with integrity and contribute to something larger than himself.</p>
      </section>

      <section className="pe-pillars" id="pillars">
        <div className="pe-section-heading">
          <p className="pe-kicker">THE PRINCE EDWARD WAY</p>
          <h2>Our six pillars</h2>
          <span className="pe-heading-rule" />
        </div>
        <div className="pe-pillar-grid">
          {pillars.map(([number, title, copy]) => (
            <article className="pe-pillar" key={number}>
              <span className="pe-pillar-mark">{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pe-life" id="life">
        <div className="pe-section-heading">
          <p className="pe-kicker">MORE THAN THE CLASSROOM</p>
          <h2>A place to discover<br />what you can do.</h2>
          <span className="pe-heading-rule" />
        </div>
        <div className="pe-life-grid">
          <article className="pe-life-card">
            <div className="pe-card-image"><Image src={classroom} alt="Prince Edward students taking part in a lesson" fill sizes="(max-width: 700px) 100vw, 33vw" /></div>
            <div className="pe-card-copy"><span>01 · LEARNING</span><h3>Think deeply.<br />Go further.</h3><p>Build strong foundations, ask questions and take pride in doing your best work.</p></div>
          </article>
          <article className="pe-life-card">
            <div className="pe-card-image"><Image src={students} alt="Prince Edward students representing their school" fill sizes="(max-width: 700px) 100vw, 33vw" /></div>
            <div className="pe-card-copy"><span>02 · SCHOOL SPIRIT</span><h3>Stand together.<br />Aim higher.</h3><p>Shared effort and friendly competition help boys grow in confidence and character.</p></div>
          </article>
          <article className="pe-life-card">
            <div className="pe-card-image"><Image src={schoolLife} alt="Students enjoying a moment together at school" fill sizes="(max-width: 700px) 100vw, 33vw" /></div>
            <div className="pe-card-copy"><span>03 · COMMUNITY</span><h3>Find your people.<br />Make your mark.</h3><p>Friendship, tradition and belonging make every school day matter.</p></div>
          </article>
        </div>
      </section>

      <section className="pe-story">
        <div className="pe-story-image"><Image src={students} alt="Prince Edward students in uniform on the school grounds" fill sizes="(max-width: 700px) 100vw, 50vw" /></div>
        <div className="pe-story-copy">
          <p className="pe-kicker">ROOTED IN TRADITION</p>
          <h2>Ready for the<br /><em>world ahead.</em></h2>
          <p>Every boy’s path is different. We give him the encouragement to explore his interests, the discipline to meet a challenge and the confidence to shape his own future.</p>
          <a className="pe-text-link" href="#pillars">WHAT WE BELIEVE <span>↗</span></a>
        </div>
      </section>

      <section className="pe-admissions" id="admissions">
        <p className="pe-kicker">YOUR NEXT CHAPTER</p>
        <h2>Make it <em>count.</em></h2>
        <p>For admissions information, please contact the Prince Edward School office.</p>
        <a className="pe-admissions-link" href="/login">SCHOOL OFFICE PORTAL <span>↗</span></a>
      </section>

      <footer className="pe-footer">
        <a className="pe-brand pe-footer-brand" href="#home">
          <Image src={crest} alt="Prince Edward School crest" />
          <span><b>PRINCE EDWARD</b><small>SCHOOL · HARARE</small></span>
        </a>
        <p>Tot Facienda Parum Factum</p>
        <a className="pe-back-top" href="#home">BACK TO TOP ↑</a>
        <small className="pe-copyright">© {new Date().getFullYear()} Prince Edward School</small>
      </footer>
    </main>
  );
}

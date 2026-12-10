import React, { useEffect, useRef, useState } from 'react';
import { company, faq, funding, modules, solutions } from './content.js';
import { recordEvent } from './storage.js';

export function Icon({ name, size = 20 }) {
  return <img className="icon" src={'/icons/' + name + '.svg'} alt="" width={size} height={size} aria-hidden="true" />;
}

export function Brand() {
  return <a href="/" className="brand" aria-label="ScreenAvails home">
    <img className="brand-logo" src="/brand/logo.svg" alt="" width="465" height="79" />
  </a>;
}

export function LinkButton({ to, children, variant = 'primary', surface = 'site', className = '' }) {
  return <a className={'button button--' + variant + ' ' + className} href={to} onClick={() => {
    if (to.startsWith('/pilot')) {
      const module = new URL(to, window.location.origin).searchParams.get('module');
      recordEvent('pilot_cta', { surface, module });
    }
    if (to === '/demo' || to.startsWith('/demo/workbench')) recordEvent('demo_start', { surface });
    if (to.startsWith('/contact?topic=demo-feedback')) recordEvent('feedback_open', { surface });
  }}>{children}</a>;
}

export function DemoBadge() {
  return <span className="demo-badge">DEMO · SIMULATED DATA</span>;
}

export function FundingAnnouncement() {
  return <aside className="funding-announcement" aria-label="Funding announcement">
    <div className="funding-announcement__inner">
      <p><time dateTime={funding.date}>{funding.dateLabel}</time><span>ScreenAvails announces <strong>{funding.amount}</strong> in funding from <strong>{funding.investor}</strong>.</span></p>
      <a href={funding.path}>Read the announcement <Icon name="arrow-up-right" size={14} /></a>
    </div>
  </aside>;
}

export function CompanyContact() {
  return <address className="company-contact">
    {company.address.map(line => <span key={line}>{line}</span>)}
    <span className="company-contact__email">{company.email}</span>
  </address>;
}

export function PageFrame({ kicker, title, description, actions, children, variant = '' }) {
  return <section className={'page-intro ' + (children ? 'page-intro--split ' : '') + variant}>
    <div className="page-intro__text" data-reveal="left">
      {kicker && <p className="eyebrow">{kicker}</p>}
      <h1>{title}</h1>
      {description && <p className="lead">{description}</p>}
      {actions && <div className="button-row">{actions}</div>}
    </div>
    {children && <div className="page-intro__visual" data-reveal="right">{children}</div>}
  </section>;
}

function NavGroup({ label, items, feature }) {
  const ref = useRef(null);
  useEffect(() => {
    const close = event => {
      if (!ref.current?.contains(event.target)) ref.current?.removeAttribute('open');
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);
  return <details ref={ref} className={'nav-group' + (feature ? ' nav-group--featured' : '')} onToggle={event => {
    if (!event.currentTarget.open) return;
    for (const other of event.currentTarget.closest('nav').querySelectorAll('details[open]')) {
      if (other !== event.currentTarget) other.open = false;
    }
  }} onKeyDown={event => {
    if (event.key === 'Escape' && ref.current?.open) {
      event.stopPropagation();
      ref.current.open = false;
      ref.current.querySelector('summary').focus();
    }
  }}>
    <summary>{label}<Icon name="caret-down" size={14} /></summary>
    <div className="nav-popup">
      <div className="nav-popup__links">{items.map(([title, href, description]) => <a href={href} key={href}><strong>{title}</strong><span>{description}</span></a>)}</div>
      {feature && <a className="nav-popup__feature" href="/demo/workbench"><img src="/media/north-relay.webp" width="1000" height="1000" alt="" /><div><strong>Open the North Relay case</strong><span>Compare the grant and the amendment.</span></div></a>}
    </div>
  </details>;
}

const productNav = [
  ['Platform overview', '/platform', 'See how the modules work together'],
  ...modules.map((item, i) => [item.name, '/products/' + item.slug, ['Extract terms from signed agreements', 'Check which rights can be offered', 'Find overlaps that need review', 'Prepare renewal decisions'][i]]),
];
const solutionsNav = [['Use cases overview', '/solutions', 'Find your rights workflow'], ...solutions.map(item => [item.name, '/solutions/' + item.slug, item.summary])];
const resourcesNav = [
  ['Evaluation scorecard', '/resources/evaluation-scorecard', 'See how the paid pilot is measured'],
  ['Trust and review controls', '/trust', 'See who approves a release decision'],
  ['Research sources', '/sources', 'Explore the market references'],
  ['News', '/news', 'Read ScreenAvails announcements'],
  ['Contact', '/contact', 'Ask about your rights workflow'],
];

export function Header({ pathname }) {
  const [menu, setMenu] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    let previous = Math.max(window.scrollY, 0);
    let travel = 0;
    const update = () => {
      const y = Math.max(window.scrollY, 0);
      const delta = y - previous;
      previous = y;
      setScrolled(y > 16);
      if (!delta) return;
      if (y < 100 || menu || header.current?.matches(':has(:focus-visible), :has(details[open])')) {
        travel = 0;
        setHidden(false);
        return;
      }
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (Math.abs(travel) > 12) setHidden(travel > 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [menu]);

  return <header ref={header} className="header" data-hidden={hidden && !menu} data-scrolled={scrolled} onFocusCapture={() => setHidden(false)} onKeyDown={event => {
    if (event.key === 'Escape' && menu) {
      setMenu(false);
      toggle.current?.focus();
    }
  }}>
    <div className="header__inner">
      <Brand />
      <nav className={'main-nav' + (menu ? ' main-nav--open' : '')} id="site-navigation" aria-label="Main">
        <NavGroup label="Product" items={productNav} feature />
        <NavGroup label="Use cases" items={solutionsNav} />
        <a href="/pricing" aria-current={pathname === '/pricing' ? 'page' : undefined}>Pricing</a>
        <NavGroup label="Resources" items={resourcesNav} />
        <div className="mobile-links">
          <a href="/demo">Explore the demo</a>
          <a href="/sign-in">Sign in</a>
          <LinkButton to="/pilot" surface="navigation">Request paid pilot</LinkButton>
        </div>
      </nav>
      <div className="header__actions">
        <a href="/demo">Demo</a>
        <a href="/sign-in">Sign in</a>
        <LinkButton to="/pilot" surface="navigation">Request paid pilot</LinkButton>
      </div>
      <button className="icon-button menu-toggle" type="button" aria-expanded={menu} aria-controls="site-navigation" aria-label={menu ? 'Close menu' : 'Open menu'} ref={toggle} onClick={() => setMenu(value => !value)}><Icon name={menu ? 'x' : 'list'} size={24} /></button>
    </div>
  </header>;
}

const footerGroups = [
  ['Product', [['Platform', '/platform'], ...modules.map(module => [module.name, '/products/' + module.slug])]],
  ['Rights workflows', [['All use cases', '/solutions'], ...solutions.map(solution => [solution.name, '/solutions/' + solution.slug])]],
  ['Evaluation', [['Public demo', '/demo'], ['Paid pilot', '/pilot'], ['Pricing', '/pricing'], ['Evaluation scorecard', '/resources/evaluation-scorecard'], ['Research sources', '/sources']]],
  ['Company', [['About', '/about'], ['Team', '/team/'], ['News', '/news'], ['Trust and governance', '/trust'], ['Contact', '/contact'], ['Workspace sign in', '/sign-in']]],
];

export function Footer({ motion, setMotion, showPilot }) {
  return <footer className="footer" id="site-footer">
    <div className="footer__entry">
      <div className="footer__feature">
        <p className="eyebrow">Fictional rights case</p>
        <h2>One amendment changed the offer.</h2>
        <p>Follow the original grant, the French streaming carve-out and the rights specialist’s decision.</p>
        <div className="button-row">
          <LinkButton to="/demo" variant="light" surface="footer">Explore the demo <Icon name="arrow-up-right" size={17} /></LinkButton>
          {showPilot && <LinkButton to="/pilot" surface="footer">Request paid pilot</LinkButton>}
        </div>
      </div>
    </div>
    <div className="footer__inner">
      <div className="footer__brand"><Brand /><p>Rights availability for independent film and television distribution.</p><CompanyContact /><a className="footer__help" href="/contact?topic=access">Get workspace help <Icon name="arrow-up-right" size={14} /></a></div>
      <nav className="footer__nav" aria-label="Footer">
        {footerGroups.map(([label, entries]) => <div key={label}><h2>{label}</h2><ul>{entries.map(([text, to]) => <li key={to}><a href={to}>{text}</a></li>)}</ul></div>)}
      </nav>
    </div>
    <div className="footer__end">
      <div className="footer__legal"><span>© {new Date().getFullYear()} ScreenAvails</span><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
      <div className="footer__controls"><button className="motion-toggle" type="button" aria-pressed={motion} onClick={() => setMotion(!motion)}><Icon name={motion ? 'pause' : 'play'} size={16} />Motion {motion ? 'on' : 'off'}</button>
      <a href="#top">Back to top <span aria-hidden="true">↑</span></a></div>
    </div>
  </footer>;
}

export function FAQ() {
  return <section className="section faq" id="faq">
    <div className="section-heading" data-reveal>
      <p className="eyebrow">Questions</p>
      <h2>Before you bring a title.</h2>
    </div>
    <div className="faq__list">{faq.map(([question, answer]) => <details key={question} data-reveal>
      <summary>{question}<Icon name="caret-down" size={18} /></summary>
      <p>{answer}</p>
    </details>)}</div>
  </section>;
}

export function Closing({ title = 'Have a title where one clause changed the offer?', description = 'Start with a fictional example or discuss a paid comparison using records your organization authorizes.' }) {
  return <section className="closing">
    <div className="closing__image" aria-hidden="true" />
    <div className="closing__content" data-reveal>
      <h2>{title}</h2><p>{description}</p>
      <div className="button-row"><LinkButton to="/pilot" surface="closing">Request paid pilot</LinkButton><LinkButton to="/demo" variant="light" surface="closing">Explore the demo</LinkButton></div>
    </div>
  </section>;
}

export function DefinitionRows({ rows }) {
  return <dl className="definition-rows">{rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>;
}

export function Territory({ country = 'Canada' }) {
  const slug = country === 'Canada' ? 'canada' : 'uk';
  return <figure className="territory"><img src={'/media/territory-' + slug + '.webp'} alt={'Outline map of ' + country} width="430" height="270" /><figcaption><Icon name="globe-hemisphere-west" size={17} />{country}<span>Request territory</span></figcaption></figure>;
}

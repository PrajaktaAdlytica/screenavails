import {TeamSection} from './Team.jsx';
import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { company, modules, pilotSteps, scorecard, solutions, story } from './content.js';
import { DemoBadge, FAQ, Icon, LinkButton } from './ui.jsx';

const clips = [
  ['Offer', 'Canada · SVOD · English and French · 2027.'],
  ['Original grant', 'The signed grant covers English and French streaming in Canada.'],
  ['Later amendment', 'French-language sublicensing is reserved to the licensor in Canada.'],
  ['Review', 'The rights specialist can approve the English-only offer after review.'],
  ['Handoff', 'The export carries the approved scope and the cited clauses.'],
];

export function LanguageTracks({ detailed = false }) {
  return <div className={'language-tracks' + (detailed ? ' language-tracks--dated' : '')}>
    {detailed && <div className="track-dates"><span>1 Jan 2027</span><span>31 Dec 2027</span></div>}
    <div className="language-track"><strong>English <span>·</span> May proceed</strong><div className="track-line track-line--eligible" aria-hidden="true" /></div>
    <div className="language-track"><strong>French <span>·</span> Reserved</strong><div className="track-line track-line--reserved" aria-hidden="true" /></div>
    <div className={detailed ? 'track-playhead track-playhead--start' : 'track-playhead'} aria-hidden="true"><i /></div>
  </div>;
}

function Hero({ motion }) {
  const [active, setActive] = useState(2);
  const [opening, setOpening] = useState('ready');
  const scene = useRef(null);
  const primaryControl = useRef(null);
  const timeline = useRef(null);
  const seen = useRef(false);
  const autoObserver = useRef(null);
  const inProgress = opening === 'playing' || opening === 'paused';

  useLayoutEffect(() => {
    if (!motion) {
      setOpening('ready');
      return undefined;
    }
    const context = gsap.context(() => {
      const film = gsap.timeline({
        paused: true,
        onStart: () => { setActive(0); setOpening('playing'); },
        onComplete: () => setOpening('complete'),
      });
      film.set('[data-opening-shutter]', { scaleX: 1, autoAlpha: 1 }, 0)
        .set('[data-opening-strip]', { xPercent: -12 }, 0)
        .to('[data-opening-shutter="reel"]', { scaleX: 0, duration: .96, ease: 'power3.inOut' }, .18)
        .to('[data-opening-shutter="still"]', { scaleX: 0, duration: 1.04, ease: 'power3.inOut' }, .82)
        .call(() => setActive(1), [], 1.34)
        .to('[data-opening-shutter="clause"]', { scaleX: 0, duration: .88, ease: 'power3.inOut' }, 1.5)
        .to('[data-opening-strip]', { xPercent: 0, duration: 2.25, ease: 'power2.inOut' }, .55)
        .call(() => setActive(2), [], 2.68)
        .fromTo('[data-clause-edge]', { scaleY: 0, autoAlpha: 1 }, { scaleY: 1, duration: .62, ease: 'power3.out', immediateRender: false }, 2.7)
        .set('[data-opening-shutter]', { autoAlpha: 0 }, 3.34);
      timeline.current = film;
    }, scene);

    if (!seen.current) {
      autoObserver.current = new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio < .28 || seen.current) return;
        seen.current = true;
        autoObserver.current?.disconnect();
        timeline.current?.restart();
      }, { threshold: .28 });
      autoObserver.current.observe(scene.current.querySelector('.hero__art'));
    }

    return () => {
      autoObserver.current?.disconnect();
      context.revert();
      timeline.current = null;
    };
  }, [motion]);

  function playOpening() {
    const film = timeline.current;
    if (!film) return;
    if (opening === 'playing') {
      film.pause();
      setOpening('paused');
      return;
    }
    if (opening === 'paused') {
      film.resume();
      setOpening('playing');
      return;
    }
    seen.current = true;
    autoObserver.current?.disconnect();
    film.restart();
  }

  function chooseStage(index) {
    seen.current = true;
    autoObserver.current?.disconnect();
    timeline.current?.pause().progress(1, true);
    setOpening('complete');
    setActive(index);
  }

  return <section className="hero" aria-labelledby="homepage-title">
    <div className="hero__copy">
      <h1 id="homepage-title" tabIndex="-1">Trace a rights offer through<br className="hero-break" /> <span className="hero-line--long">every amendment that governs it.</span></h1>
      <p>Film and TV rights availability. See what you can license and which clause controls the decision.</p>
      <div className="button-row"><LinkButton to="/demo" variant="outline" surface="hero">Explore the demo</LinkButton><LinkButton to="/pilot" surface="hero">Request paid pilot</LinkButton></div>
    </div>
    <div className="hero__media" ref={scene} data-opening={motion ? opening : 'off'}>
      {motion && <div className="hero__film-actions" aria-label="Opening film controls">
        <span className="hero__opening-label"><Icon name="film-strip" size={17} /> North Relay · Offer sequence</span>
        <div className="hero__opening-buttons">
          <button ref={primaryControl} className="hero__replay" type="button" onClick={playOpening}><Icon name={opening === 'playing' ? 'pause' : 'play'} size={15} />{opening === 'playing' ? 'Pause opening' : opening === 'paused' ? 'Resume opening' : opening === 'complete' ? 'Replay opening' : 'Play opening'}</button>
          {inProgress && <button className="hero__replay hero__skip" type="button" onClick={() => { chooseStage(2); primaryControl.current?.focus(); }}>Skip opening</button>}
        </div>
      </div>}
      <div className="hero__art">
        <figure className="hero__reel"><img src="/media/reel.webp" alt="A silver 35 mm film reel" width="800" height="800" fetchPriority="high" /><span className="hero__shutter" data-opening-shutter="reel" aria-hidden="true" /></figure>
        <figure className="hero__still"><img src="/media/north-relay.webp" alt="A coastal relay station at dawn from the fictional film North Relay" width="1000" height="1000" fetchPriority="high" /><figcaption><em>North Relay</em> · Fictional title</figcaption><span className="hero__shutter" data-opening-shutter="still" aria-hidden="true" /></figure>
        <article className="hero__clause" id="hero-clause" aria-live={inProgress ? "off" : "polite"}><div key={active} className="hero__clause-copy"><h2>{clips[active][0]}</h2><p>{clips[active][1]}</p></div><span className="hero__clause-edge" data-clause-edge aria-hidden="true" /><span className="hero__shutter" data-opening-shutter="clause" aria-hidden="true" /></article>
      </div>
      <div className="hero__sequence" style={{ '--marker': [6, 29, 54, 76, 94][active] + '%' }}>
        <div className="hero__filmstrip" aria-hidden="true"><div className="hero__strip-image"><img src="/media/strip.webp" alt="" width="2000" height="667" data-opening-strip /><div className="hero__frame-divides"><i /><i /><i /><i /></div></div></div>
        <div className="hero__ruler">
          <div className="hero__marker" aria-hidden="true" />
          <div className="hero__stages" aria-label="Offer story stages">{clips.map(([title], index) => <button type="button" key={title} aria-pressed={active === index} aria-controls="hero-clause" onClick={() => chooseStage(index)}>{title}</button>)}</div>
        </div>
      </div>

    </div>
  </section>;
}

const aiSteps = [
  ['Read the agreements', 'AI proposes structured rights terms from signed documents.', 'Original grant · NR-GR-014 §2(a)', 'Distributor may sublicense English and French SVOD rights in Canada.', [['Territory', 'Canada'], ['Platform', 'SVOD'], ['Languages', 'English and French']]],
  ['Compare the amendments', 'AI proposes which grant an amendment changes, flags a possible restriction and cites the clause.', 'Later amendment · NR-AM-002 §1(b)', 'French-language SVOD sublicensing in Canada is reserved to the licensor for the 2027 window.', [['Affected language', 'French'], ['Window', 'Jan–Dec 2027'], ['Proposed scope', 'English may proceed']]],
  ['Send it for review', 'Rights Availability applies approved terms to the offer. A rights specialist confirms which scope can be released or keeps the case open.', 'Reviewer check · North Relay', 'Inspect the original grant and the later amendment before approving any scope.', [['English', 'Eligible for review'], ['French', 'Reserved'], ['Approval owner', 'Rights specialist']]],
];

function AIWorkflow() {
  const [step, setStep] = useState(0);
  const [title, detail, source, excerpt, fields] = aiSteps[step];
  return <section className="section ai-workflow" id="ai-workflow" aria-labelledby="ai-title">
    <div className="section-heading" data-reveal="left">
      <p className="eyebrow">The solution · Where AI comes in</p>
      <h2 id="ai-title">Turn signed clauses into a reviewable rights check.</h2>
      <p>AI reads the agreements and proposes what changed. ScreenAvails uses approved rights terms to check the offer. Your rights team makes the release decision.</p>
    </div>
    <div className="ai-workflow__board" data-reveal>
      <div className="ai-workflow__steps" aria-label="AI workflow stages">{aiSteps.map(([label], index) => <button key={label} type="button" aria-pressed={step === index} aria-controls="ai-example" onClick={() => setStep(index)}><Icon name={['file-text', 'intersect', 'check-circle'][index]} size={20} />{label}</button>)}</div>
      <div id="ai-example" className="ai-workflow__example" aria-live="polite">
        <div><DemoBadge /><h3>{title}</h3><p>{detail}</p><div className="ai-workflow__source"><strong>{source}</strong><p>{excerpt}</p></div></div>
        <div className="ai-workflow__result"><h3>{['Extracted terms', 'Proposed change', 'Review handoff'][step]}</h3><dl>{fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
      </div>
    </div>
  </section>;
}

function DashboardPreview() {
  const [active, setActive] = useState(0);
  const [evidence, setEvidence] = useState(null);
  const ivory = active === 1;
  const path = ivory ? '/demo/workbench?case=ivory' : '/demo/workbench';
  const excerpts = ivory ? ['The original grant covers English-language SVOD in the United Kingdom.', 'The amendment points to a missing executed Schedule B.'] : ['The original grant covers English- and French-language SVOD in Canada.', 'The amendment reserves French-language SVOD sublicensing in Canada throughout the 2027 offer.'];
  return <section className="preview" id="demo-preview" aria-labelledby="preview-title">
    <div className="preview__intro"><p className="eyebrow">Interactive product demo</p><p>Open the original grant and the later amendment. Then compare North Relay with a case that must stay open because a schedule is missing.</p></div>
    <div className="preview__heading"><h2 id="preview-title">Rights Availability</h2><DemoBadge /></div>
    <div className="preview__grid">
      <div className="preview__queue" aria-label="Fictional case queue">{['North Relay', 'Ivory Weather · Open'].map((item, index) => <button className={active === index ? 'is-active' : ''} type="button" key={item} aria-pressed={active === index} onClick={() => { setActive(index); setEvidence(null); }}>{item}</button>)}</div>
      <div className="preview__case"><h3>{ivory ? 'Ivory Weather' : 'North Relay'}</h3>{ivory ? <div className="open-preview"><span className="open-label">Open</span><strong>Executed Schedule B needed</strong><p>The signed amendment refers to a missing schedule.</p></div> : <div className="mini-status"><div><span>English</span><strong className="approved-fill">May proceed</strong></div><div><span>French</span><strong className="reserved-fill">Reserved</strong></div></div>}</div>
      <div className="preview__sources"><h3>Source inspector</h3>{['Original grant', 'Later amendment'].map((source, index) => <button type="button" className="source-row" aria-expanded={evidence === index} key={source} onClick={() => setEvidence(evidence === index ? null : index)}><Icon name="file-text" size={19} /><span>{source}</span></button>)}</div>
      {evidence !== null && <div className="preview__evidence"><strong>{evidence === 0 ? 'Original grant' : 'Later amendment'}</strong><p>{excerpts[evidence]}</p><a href={path + (ivory ? '&' : '?') + 'source=' + (evidence === 0 ? 'grant' : 'amendment')}>Inspect the full evidence</a></div>}
    </div>
    <div className="preview__foot"><span>Inspect the sources and record a simulated reviewer decision.</span><LinkButton to={path} variant="outline" surface="case-preview">Open the workbench</LinkButton></div>
  </section>;
}

export function ModuleCards() {
  return <div className="product-grid">{modules.map(module => <article className={'module-card module-card--' + module.theme} key={module.slug} data-reveal>
    <div className="module-card__art"><Icon name={module.icon} size={32} /><div className="module-art-labels">{module.example.slice(0, 2).map(([label, value]) => <div key={label}><small>{label}</small><span>{value}</span></div>)}</div></div>
    <div className="module-card__body"><h3>{module.name}</h3><p>{module.summary}</p><a href={'/products/' + module.slug}>Explore {module.name}<Icon name="arrow-up-right" size={15} /></a></div>
  </article>)}</div>;
}

export function UseCaseCards({ rail = false }) {
  const track = useRef(null);
  const move = direction => {
    const first = track.current?.querySelector('article');
    if (first) track.current.scrollBy({ left: direction * (first.offsetWidth + 18), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  return <>
    {rail && <div className="rail__controls"><button className="icon-button" aria-label="Previous use case" type="button" onClick={() => move(-1)}><Icon name="caret-left" /></button><button className="icon-button" aria-label="Next use case" type="button" onClick={() => move(1)}><Icon name="caret-right" /></button></div>}
    <div className={rail ? 'use-case-grid use-case-grid--rail' : 'use-case-grid'} ref={track}>{solutions.map(solution => <article className="use-case-card" key={solution.slug}><figure className="use-case-card__image"><img src={'/media/' + solution.image} alt="" loading="lazy" width="720" height="405" /></figure><div><h3>{solution.name}</h3><p>{solution.summary}</p><a href={'/solutions/' + solution.slug}>Explore {solution.name.toLowerCase()}<Icon name="arrow-up-right" size={15} /></a></div></article>)}</div>
  </>;
}

export function PriceCards() {
  const prices = [
    ['Public walkthrough', `0 ${company.quoteCurrency}`, 'Inspect two fictional cases and export a simulated decision. Opens without an account.', 'Explore demo', '/demo'],
    ['Paid Rights Availability evaluation', `Quoted in ${company.quoteCurrency}`, 'Replay prior decisions across 100 eligible titles, with agreed baseline, permissions and reviewer.', 'Request paid pilot', '/pilot'],
    ['Proposed annual scope', `Quoted in ${company.quoteCurrency}`, 'Annual pricing depends on the active title catalog and licensed sales team. Other modules are quoted separately.', 'Discuss annual scope', '/pilot?module=rights-availability'],
  ];
  return <>
    <p className="pricing-currency">Pricing in {company.quoteCurrencyName} ({company.quoteCurrency})</p>
    <div className="price-grid">{prices.map(([name, price, description, label, link], index) => <article className={'price-card' + (index === 1 ? ' price-card--lead' : '')} data-reveal key={name}><Icon name={['film-strip', 'file-text', 'folders'][index]} size={27} /><h3>{name}</h3><p className="price-card__amount">{price}</p><p>{description}</p><LinkButton to={link} variant={index === 1 ? 'primary' : 'outline'} surface="pricing">{label}</LinkButton></article>)}</div>
  </>;
}

function EvidenceStory({ stage, onStage }) {
  return <section className="story-section" id="how-it-works"><div className="section-heading" data-reveal="left"><p className="eyebrow">The review sequence</p><h2>Follow the offer back to the clause.</h2><p>Proposed findings carry the original source. Your rights specialist determines what can be released.</p><a className="story-skip" href="#products">Skip to products</a></div>
    <div className="story-scene" data-pin style={{ '--progress': stage / 4 }}>
      <div className="story-scene__media"><img src="/media/strip.webp" alt="" loading="lazy" width="2000" height="667" /><DemoBadge /></div>
      <div className="story-scene__controls" aria-label="Evidence chapter"><div className="story-progress" aria-hidden="true"><i /></div>{story.map(([step], index) => <button type="button" aria-pressed={stage === index} aria-controls="story-frame" key={step} onClick={() => onStage(index)}>{step}</button>)}</div>
      <div className="story-frame" id="story-frame"><div><p className="eyebrow">{story[stage][0]}</p><h3>{story[stage][1]}</h3><p>{story[stage][2]}</p></div><LinkButton variant="light" surface="evidence-story" to="/demo/workbench">Inspect this case</LinkButton></div>
    </div>
  </section>;
}

export function Home({ stage, onStage, motion }) {
  return <>
    <Hero motion={motion} />
    <section className="section problem-section"><div data-reveal="left"><p className="eyebrow">The rights desk</p><h2>The deal grid says available.<br />Then someone opens the amendment.</h2><p>Years of signed grants and amendments can sit behind one cell. A language reservation changes what your team can quote, even when the title looks open for the requested dates.</p></div><div className="problem-visual" data-reveal="right"><div><Icon name="folders" /><span>Spreadsheet</span><strong>Appears available</strong></div><div><Icon name="file-text" /><span>Later amendment</span><strong>French SVOD reserved</strong></div><div><Icon name="check-circle" /><span>Rights desk</span><strong>Confirm released scope</strong></div></div></section>
    <section className="amendment-section" aria-labelledby="amendment-title"><h2 id="amendment-title">One edit changes the offer.</h2><LanguageTracks /></section>
    <AIWorkflow />
    <section className="section" id="products"><div className="section-heading" data-reveal><p className="eyebrow">Four product offers</p><h2>From signed agreements to the next offer.</h2><p>Prepare the agreement set, check a request, review overlaps and plan upcoming renewals. Rights Availability leads the paid evaluation.</p></div><ModuleCards /></section>
    <section className="authority"><div className="authority__image"><img src="/media/ivory-weather.webp" width="1000" height="1000" loading="lazy" alt="Snowy observatory from the fictional film Ivory Weather" /><span><i>Ivory Weather</i> · Fictional title</span></div><div className="authority__copy" data-reveal="right"><p className="eyebrow">Reviewer authority</p><h2>Your rights team makes the call.</h2><p>Choose the controlling clause, record the decision and leave an audit trail. If the executed amendment or schedule is missing, the case stays open with a next action.</p><div className="open-card"><Icon name="warning-circle" /><span><strong>Ivory Weather · Open</strong><small>Executed Schedule B needed. No approved release scope.</small></span></div><LinkButton to="/trust" variant="light">See reviewer controls</LinkButton></div></section>
    <section className="section use-case-section" id="use-cases"><div className="section-heading" data-reveal><p className="eyebrow">Use cases</p><h2>Where decisions need an evidence trail.</h2></div><UseCaseCards rail /></section>
    <DashboardPreview />
    <EvidenceStory stage={stage} onStage={onStage} />
    <section className="feedback section"><div data-reveal="left"><p className="eyebrow">Review and feedback</p><h2>Bring a decision your team already made.</h2><p>Where would you look for the governing clause? Which part of the offer would you keep open? Compare the fictional example with how your rights desk works.</p><div className="button-row"><LinkButton to="/demo" surface="feedback">Review the sample</LinkButton><LinkButton to="/contact?topic=demo-feedback" variant="outline" surface="feedback">Share feedback</LinkButton></div></div><div className="export-preview" data-reveal="right"><DemoBadge /><Icon name="file-text" size={34} /><h3>North Relay</h3><dl><dt>Reviewed scope</dt><dd>English only · Canada · SVOD</dd><dt>Controlling clause</dt><dd>NR-AM-002 §1(b)</dd></dl><a href="/simulated-decision-export.json" download>Download sample record<Icon name="download-simple" size={18} /></a></div></section>
    <section className="section home-pilot"><div className="section-heading" data-reveal><p className="eyebrow">Paid Rights Availability evaluation</p><h2>Replay past offers with the people who made the calls.</h2><p>Bring executed agreements and amendments, an authorized set of 100 eligible titles, a baseline and a named reviewer. Agree the criteria before the comparison starts.</p><LinkButton to="/pilot" surface="homepage-pilot">See pilot scope and prerequisites</LinkButton></div><div className="pilot-tables"><ol>{pilotSteps.map(([title, detail]) => <li key={title}><strong>{title}</strong><p>{detail}</p></li>)}</ol><div><h3>Evaluation scorecard</h3>{scorecard.map(([metric]) => <p key={metric}><Icon name="check-circle" size={17} />{metric}</p>)}<a href="/resources/evaluation-scorecard">View the comparison criteria</a></div></div></section>
    <section className="section home-pricing" id="pricing"><div className="section-heading" data-reveal><p className="eyebrow">Proposed pricing</p><h2>Scope the evaluation around your catalog.</h2></div><PriceCards /></section>
    <FAQ />
    <TeamSection />
    <section className="section home-about"><div data-reveal="left"><p className="eyebrow">About ScreenAvails</p><h2>Built around the work of a rights desk.</h2><p>ScreenAvails is being developed for independent distributors working across multiple territories and platforms.</p><a href="/about">About ScreenAvails</a> <a href="/contact">Contact us</a></div><img src="/media/north-relay.webp" alt="North Relay film still" loading="lazy" width="1000" height="1000" /></section>
  </>;
}

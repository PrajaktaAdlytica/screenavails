import React, { useRef, useState } from 'react';
import { company, modules, pilotSteps, scorecard, solutions, sources } from './content.js';
import { LanguageTracks, ModuleCards, PriceCards, UseCaseCards } from './Home.jsx';
import { Closing, CompanyContact, DefinitionRows, DemoBadge, FAQ, Icon, LinkButton, PageFrame, Territory } from './ui.jsx';

const params = new URLSearchParams(window.location.search);

function Points({ points }) {
  return <section className="section points"><div className="section-heading" data-reveal><p className="eyebrow">Workflow</p><h2>From request to review.</h2></div><div className="points__grid">{points.map(([title, summary], index) => <article key={title} data-reveal><Icon name={['folders', 'file-text', 'check-circle'][index % 3]} size={24} /><h3>{title}</h3><p>{summary}</p></article>)}</div></section>;
}

export function Platform() {
  return <>
    <PageFrame kicker="Platform" title="A decision trail for every rights offer." description="Bring signed terms into a reviewable record, check an offer and carry the governing clauses through to the next decision." actions={<LinkButton to="/demo" surface="platform">Explore the demo</LinkButton>}><div className="platform-visual">{modules.map(item => <a key={item.slug} href={'/products/' + item.slug}><Icon name={item.icon} size={26} /><strong>{item.name}</strong></a>)}</div></PageFrame>
    <section className="section module-directory"><div className="section-heading"><h2>Four connected jobs.</h2><p>Agree territory, platform and language definitions with your rights desk before evaluating the workflow.</p></div><ModuleCards /></section>
    <Closing />
  </>;
}

export function ProductPage({ module }) {
  const availability = module.slug === 'rights-availability';
  const conflicts = module.slug === 'rights-conflicts';
  return <>
    <PageFrame kicker={module.name} title={module.headline} description={module.summary} actions={<><LinkButton to={module.action[1]} surface={module.slug}>{module.action[0]}</LinkButton><LinkButton to="/platform" variant="outline">See the full platform</LinkButton></>}>
      <div className={'module-showcase module-showcase--' + module.theme}><Icon name={module.icon} size={34} /><DemoBadge /><h2>{module.name}</h2><DefinitionRows rows={module.example} />{availability && <Territory />}{conflicts && <LanguageTracks detailed />}</div>
    </PageFrame>
    <Points points={module.points} />
    <section className="section product-handoff"><div data-reveal="left"><p className="eyebrow">Source and review</p><h2>Keep the decision attached to its evidence.</h2><p>An authorized rights specialist reviews proposed findings. Missing documents, unclear terms and ambiguous precedence stay open with an owner and a next action.</p><LinkButton to="/trust" variant="outline">See review controls</LinkButton></div><div className="source-visual" data-reveal="right"><p className="eyebrow">North Relay · Fictional example</p><h3>Original grant and amendment.</h3><DefinitionRows rows={ [['Grant', 'NR-GR-014 §2(a)'], ['Later amendment', 'NR-AM-002 §1(b)'], ['Review owner', 'Rights specialist']] } /></div></section>
    <Closing />
  </>;
}

export function SolutionsPage({ solution }) {
  if (!solution) return <><PageFrame kicker="Use cases" title="Start where the next rights decision gets stuck." description="Find the workflow that matches your deal desk, archive migration or next renewal review." /><section className="section use-case-section"><UseCaseCards /></section><Closing /></>;
  return <>
    <PageFrame kicker={solution.name} title={solution.headline} description={solution.summary} actions={<LinkButton to={solution.action[1]} surface={solution.slug}>{solution.action[0]}</LinkButton>}>
      <figure className="page-still"><img src={'/media/' + solution.image} alt="" width="1000" height="1000" /><figcaption>{solution.name}</figcaption></figure>
    </PageFrame>
    <section className="section product-handoff"><div data-reveal="left"><p className="eyebrow">The workflow</p><h2>{solution.name} in practice.</h2><p>{solution.detail}</p></div><div className="source-visual" data-reveal="right"><h3>What to bring</h3><p>{solution.prep}</p><LinkButton to="/pilot" variant="outline" surface={solution.slug}>Discuss a comparison</LinkButton></div></section>
    <Closing />
  </>;
}

export function Pricing() {
  return <><PageFrame kicker="Proposed pricing" title="Start with one paid evaluation." description="Explore a fictional case, scope a paid comparison and discuss annual access after the review." /><section className="section pricing-page"><PriceCards /></section><FAQ /><Closing /></>;
}

function Field({ label, name, type = 'text', options, required = false, defaultValue }) {
  return <label className="field"><span>{label}{!required && <small>Optional</small>}</span>
    {options ? <select name={name} required={required} defaultValue={defaultValue ?? ''}><option value="">Select an option</option>{options.map(option => <option key={option}>{option}</option>)}</select> : type === 'textarea' ? <textarea name={name} required={required} rows="4" defaultValue={defaultValue} /> : <input name={name} type={type} required={required} defaultValue={defaultValue} autoComplete={name === 'email' ? 'email' : name === 'organization' ? 'organization' : name === 'name' ? 'name' : undefined} />}
  </label>;
}

const topics = [
  ['product', 'Product question'], ['guided-demo', 'Guided demo'], ['pilot', 'Paid evaluation'],
  ['demo-feedback', 'Demo feedback'], ['partner', 'Partner inquiry'], ['privacy', 'Privacy'], ['access', 'Access help'],
];
const roles = ['Head of rights sales', 'Rights sales manager', 'Licensing coordinator', 'Rights specialist or counsel', 'Rights operations administrator', 'Other'];

function PreviewForm({ pilot = false }) {
  const [complete, setComplete] = useState(false);
  const success = useRef(null);
  const selectedModule = modules.find(item => item.slug === params.get('module'))?.name ?? 'Rights Availability';
  const topic = topics.find(entry => entry[0] === params.get('topic'))?.[1];
  function submit(event) {
    event.preventDefault();
    setComplete(true);
    requestAnimationFrame(() => success.current?.focus());
  }
  if (complete) return <div className="intake-success" tabIndex="-1" ref={success}><Icon name="check-circle" size={31} /><h2>{pilot ? 'Pilot intake preview complete.' : 'Contact form preview complete.'}</h2><p>Your entries stayed in this browser. You can explore the fictional case or return to the form.</p><div className="button-row"><LinkButton to="/demo" surface="form-preview">Explore the demo</LinkButton><button className="button button--outline" type="button" onClick={() => setComplete(false)}>Return to form</button></div></div>;
  return <form className="intake-form" onSubmit={submit}>
    <div className="intake-form__start"><h2>{pilot ? 'Request a paid pilot' : topic === 'Guided demo' ? 'Request a guided demo' : 'Send a message'}</h2><p>Form preview. Entries stay in this browser. Describe your workflow without including agreements or private title records.</p></div>
    <div className="form-grid">
      <Field name="name" label="Name" required /><Field name="email" label="Work email" type="email" required />
      <Field name="organization" label="Organization" required /><Field name="role" label="Role" options={roles} required />
      {pilot ? <>
        <Field name="organizationType" label="Organization type" options={['Independent distributor', 'Sales agency', 'Studio or production company', 'Rights services partner', 'Other']} />
        <Field name="catalogSize" label="Approximate active titles" options={['Under 100', '100–499', '500–1,999', '2,000 or more', 'Unknown']} />
        <Field name="module" label="Module" options={modules.map(item => item.name)} defaultValue={selectedModule} required />
        <Field name="pilotInterest" label="Evaluation interest" options={['Discuss a paid comparison', 'Compare with existing workflow', 'Explore annual scope']} required />
        <Field name="readiness" label="Authorized data readiness" options={['Authorization confirmed', 'Approval in progress', 'Authorization to discuss']} required />
        <Field name="reviewer" label="Reviewer readiness" options={['Named', 'To be assigned', 'Unknown']} required />
        <Field name="buyer" label="Budget-owner involvement" options={['I own the budget', 'Budget owner is involved', 'To be confirmed']} />
        <Field name="workflow" label="Current rights workflow" />
      </> : <Field name="topic" label="Topic" options={topics.map(([, name]) => name)} defaultValue={topic} required />}
    </div>
    <Field name="details" label={pilot ? 'Challenge or decision to replay' : 'Message'} type="textarea" required={!pilot} />
    <fieldset className="follow-up"><legend>May ScreenAvails follow up about this request?</legend><label><input type="radio" name="followUp" value="yes" required /> Yes</label><label><input type="radio" name="followUp" value="no" required /> No</label></fieldset>
    <button type="submit" className="button button--primary">{pilot ? 'Preview pilot request' : 'Preview message'}</button>
    <p className="form-foot">See how the preview handles entries in the <a href="/privacy">privacy notice</a>.</p>
  </form>;
}

export function Pilot() {
  return <>
    <PageFrame kicker="Paid Rights Availability evaluation" title="Replay past decisions across 100 eligible titles." description="Compare the same offers against your current rights workflow. Agree the reviewer, baseline, and success rules before the scoped evaluation starts." actions={<LinkButton to="#pilot-form" surface="pilot">Scope the evaluation</LinkButton>}>
      <div className="module-showcase module-showcase--rose"><Icon name="file-text" size={32} /><h2>Evaluation scope</h2><DefinitionRows rows={ [['Pilot quote', `Agreed after discovery in ${company.quoteCurrency}`], ['Annual plan', `Quoted in ${company.quoteCurrency}`], ['Required records', 'Authorized executed grants and amendments'], ['Decision authority', 'Named rights reviewer']] } /></div>
    </PageFrame>
    <section className="section pilot-page"><div className="pilot-page__steps"><h2>Before the comparison.</h2><ol>{pilotSteps.map(([title, detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}</ol><a href="/resources/evaluation-scorecard">See the evaluation scorecard</a></div><div id="pilot-form"><PreviewForm pilot /></div></section>
  </>;
}

export function Contact() {
  return <><PageFrame kicker="Contact" title="Talk to us about your rights workflow." description="Ask a product question, share feedback on the fictional walkthrough or discuss a scoped comparison." /><section className="section pilot-page"><div className="pilot-page__steps"><h2>What can we help with?</h2><CompanyContact /><p>Choose a topic that matches your question. For a paid evaluation, the pilot page shows the records and review roles to prepare.</p><LinkButton to="/pilot" variant="outline" surface="contact">Review pilot scope</LinkButton></div><PreviewForm /></section></>;
}

export function SignIn() {
  const [complete, setComplete] = useState(false);
  const email = useRef(null);
  const confirmation = useRef(null);

  function submit(event) {
    event.preventDefault();
    email.current.value = '';
    setComplete(true);
    requestAnimationFrame(() => confirmation.current?.focus());
  }

  function startOver() {
    setComplete(false);
    requestAnimationFrame(() => email.current?.focus());
  }

  return <section className="section sign-in" aria-labelledby="sign-in-title">
    <div className="sign-in__panel">
      <p className="eyebrow">Workspace access</p>
      <h1 id="sign-in-title">Sign in to ScreenAvails.</h1>
      <p className="sign-in__intro">Use your work email to preview signing in with an email link.</p>
      {complete ? <div className="sign-in__confirmation" tabIndex="-1" ref={confirmation}>
        <Icon name="check-circle" size={26} />
        <h2>Sign-in preview complete.</h2>
        <p>In a connected workspace, you would receive a link by email. You can open the public demo now.</p>
        <LinkButton to="/demo" surface="sign-in">Open public demo</LinkButton>
        <button className="button button--outline" type="button" onClick={startOver}>Return to sign in</button>
      </div> : <form className="sign-in__form" onSubmit={submit}>
        <label className="field" htmlFor="sign-in-email"><span>Work email</span>
          <input id="sign-in-email" ref={email} type="email" autoComplete="email" placeholder="you@distributor.com" aria-describedby="sign-in-note" required />
        </label>
        <button className="button button--primary" type="submit">Preview sign-in link <Icon name="arrow-up-right" size={17} /></button>
        <p id="sign-in-note">This preview sends no email and stores no address.</p>
      </form>}
      <div className="sign-in__help">
        <a href="/contact?topic=access">Get access help</a>
        <a href="/privacy">Privacy</a>
      </div>
    </div>
    <aside className="sign-in__screen">
      <div className="sign-in__screen-content">
        <DemoBadge />
        <h2>See the clause that changed the offer.</h2>
        <p>Review the fictional North Relay deal and trace the French streaming restriction to its source.</p>
        <LinkButton to="/demo" variant="light" surface="sign-in-panel">Explore the public demo</LinkButton>
      </div>
    </aside>
  </section>;
}

export function EvaluationScorecard() {
  return <><PageFrame kicker="Evaluation scorecard" title="Agree how the pilot will be judged." description="Run the same decisions against your existing workflow and the proposed review. Set thresholds before comparison begins." actions={<LinkButton to="/pilot" surface="scorecard">Request paid pilot</LinkButton>} /><section className="section"><div className="scorecard-table"><table><caption>Proposed comparison criteria</caption><thead><tr><th scope="col">Measure</th><th scope="col">Evaluation method</th><th scope="col">Threshold</th></tr></thead><tbody>{scorecard.map(([name, method]) => <tr key={name}><th scope="row">{name}</th><td>{method}</td><td>Agree in scope</td></tr>)}</tbody></table></div></section></>;
}

export function SourcesPage() {
  return <><PageFrame kicker="Sources" title="Market references and preview assumptions." description="Vendor references informed the research. ScreenAvails product screens use fictional records and proposed workflows." actions={<LinkButton to="/demo" surface="sources">Explore the demo</LinkButton>} /><section className="section source-list">{sources.map(([name, summary, url]) => <article key={url}><Icon name="file-text" /><div><h2>{name}</h2><p>{summary}</p></div><a href={url} target="_blank" rel="noreferrer">Open source <Icon name="arrow-up-right" size={17} /></a></article>)}</section></>;
}

const information = {
  '/trust': { kicker: 'Trust and governance', title: 'Keep the source, reviewer and decision together.', intro: 'Confirm data permission, access and decision authority before evaluating an offer workflow.', points: [['Authorized data', 'Use a representative, authorized set of executed agreements and amendments during a scoped evaluation.'], ['Explicit reviewer authority', 'An assigned rights specialist interprets the governing clauses and approves what can be released.'], ['Open evidence', 'Keep unsupported scope and ambiguous precedence open with an owner and a next action.']] },
  '/about': { kicker: 'About ScreenAvails', title: 'Built around the work of a rights desk.', intro: 'We’re developing ScreenAvails for independent film and television distributors that manage rights across multiple markets.', points: [['The deal desk', 'Sales managers and licensing coordinators prepare title offers.'], ['Rights operations', 'Administrators maintain agreements, link amendments and route exceptions.'], ['The rights specialist', 'The authorized reviewer selects the controlling source and records the release decision.']] },
  '/privacy': { kicker: 'Preview privacy', title: 'How this preview handles information.', intro: 'Public cases, clauses, reviewer names and exported records are fictional.', points: [['Browser-local forms', 'The pilot and contact forms demonstrate an intake flow. Entered form details stay on the current page and the preview sends nothing to a server.'], ['Local decisions and interaction events', 'The browser stores your simulated decisions and limited interaction categories for this preview. The events exclude personal form details, case records and clause text.'], ['Questions', 'Use the privacy topic on the contact form to preview how a question could be routed.']] },
  '/terms': { kicker: 'Public preview terms', title: 'Using the ScreenAvails preview.', intro: 'ScreenAvails provides a simulated workflow for product evaluation.', points: [['Fictional records', 'The example titles, source documents, decisions and exports illustrate a workflow.'], ['Review authority', 'A real rights decision requires executed evidence and approval from your organization’s authorized reviewer.'], ['Commercial scope', 'Evaluations and annual access would operate under a separately agreed scope.']] },
};

export function Information({ pathname }) {
  const item = information[pathname];
  return <><PageFrame kicker={item.kicker} title={item.title} description={item.intro} actions={<LinkButton to={pathname === '/privacy' ? '/contact?topic=privacy' : '/contact'} variant="outline">Contact ScreenAvails</LinkButton>}>
    {pathname === '/about' && <figure className="page-still"><img src="/media/north-relay.webp" alt="Fictional North Relay film still" width="1000" height="1000" /><figcaption><em>North Relay</em> · Fictional title</figcaption></figure>}
  </PageFrame><section className="section information-list">{item.points.map(([title, detail]) => <article data-reveal key={title}><h2>{title}</h2><p>{detail}</p></article>)}</section></>;
}

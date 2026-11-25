import React, { useRef, useState } from 'react';
import fixtures from './fixtures.json';
import { LanguageTracks } from './Home.jsx';
import { DefinitionRows, DemoBadge, Icon, LinkButton, PageFrame, Territory } from './ui.jsx';
import { readLocal, recordEvent, writeLocal } from './storage.js';

const query = new URLSearchParams(window.location.search);
const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const date = value => dateFormat.format(new Date(value + 'T00:00:00Z'));
const caseKeys = ['north', 'ivory'];

export function DemoLanding() {
  return <>
    <PageFrame kicker="Public product demo" title="Open a streaming offer and follow the evidence." description="Start with a fictional film that looks available in English and French until a later amendment changes the result." actions={<><LinkButton to="/demo/workbench" surface="demo-landing">Start walkthrough</LinkButton><LinkButton to="/demo/buyer-account" variant="outline">View simulated buyer account</LinkButton></>}>
      <figure className="page-still"><img src="/media/north-relay.webp" alt="Fictional North Relay film still" width="1000" height="1000" /><figcaption><em>North Relay</em><DemoBadge /></figcaption></figure>
    </PageFrame>
    <section className="section demo-case-list"><div className="section-heading"><h2>Two cases. Two review outcomes.</h2><p>Inspect fixed fictional sources, record a local reviewer action and download the resulting example.</p></div>
      <div className="demo-case-grid">{fixtures.records.map((item, index) => <article key={item.caseId}><img src={'/media/' + (index ? 'ivory-weather.webp' : 'north-relay.webp')} alt="" width="1000" height="1000" /><div><p className="eyebrow">{index ? 'Open for evidence' : 'Partial offer review'}</p><h3>{item.title}</h3><p>{item.proposedFinding}</p><LinkButton to={'/demo/workbench?case=' + caseKeys[index]} variant="outline" surface="demo-landing">Open {item.title}</LinkButton></div></article>)}</div>
    </section>
    <section className="section demo-more"><div><h2>Walk through it with your team.</h2><p>Discuss how a source-linked review could fit your existing rights desk.</p></div><LinkButton to="/contact?topic=guided-demo" variant="outline">Request a guided demo</LinkButton></section>
  </>;
}

export function BuyerAccount() {
  const facts = [
    ['Named buyer', 'Rowan Pike · Head of Rights Sales Operations'],
    ['Named operator', 'Leena Hart · Rights Operations Administrator'],
    ['Reviewer', 'Mira Sen · Rights Specialist'],
    ['Data owner', 'Ellis Roe · Catalog Operations Director'],
    ['Data authorization', 'In progress'],
    ['Baseline', 'Existing rights platform, deal grid and counsel review'],
    ['Proposed evaluation', '100 eligible titles · Rights Availability'],
    ['Quote and signed scope', 'Discovery quote pending · Scope unsigned'],
    ['Next action', 'Confirm permission, identify the signer and agree the review protocol'],
  ];
  return <>
    <PageFrame kicker="Simulated buyer account" title="Morrowbank Distribution evaluation" description="See which people, records and comparison rules a scoped evaluation would need." actions={<><LinkButton to="/demo/workbench">Open the case workbench</LinkButton><LinkButton to="/pilot" variant="outline">Review pilot prerequisites</LinkButton></>}><div className="buyer-card"><DemoBadge /><DefinitionRows rows={facts.slice(0, 5)} /></div></PageFrame>
    <section className="section buyer-overview"><div><h2>Proposed evaluation</h2><DefinitionRows rows={facts.slice(5)} /></div><div className="buyer-activity"><h2>Simulated activity</h2><p><strong>Nov 10, 2026</strong> · Reviewed the North Relay sample.</p><p><strong>Nov 17, 2026</strong> · Requested a scope conversation in the simulation.</p></div></section>
  </>;
}

function WorkbenchCase({ record, isIvory }) {
  const { caseId, sourceReferences, assignedReviewer, offerRequest, title } = record;
  const originalKey = sourceReferences[0].sourceId;
  const amendmentKey = sourceReferences[1].sourceId;
  const initialSource = query.get('source') === 'amendment' ? amendmentKey : query.get('source') === 'grant' ? originalKey : null;
  const key = 'screenavails:decision:' + caseId;
  const [decision, setDecision] = useState(() => readLocal(key, null));
  const [sourceKey, setSourceKey] = useState(initialSource);
  const [read, setRead] = useState(() => decision ? sourceReferences.map(item => item.sourceId) : initialSource ? [initialSource] : []);
  const [choice, setChoice] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [message, setMessage] = useState('');
  const decisionHeading = useRef(null);
  const source = sourceReferences.find(item => item.sourceId === sourceKey);
  const approved = decision?.status === 'approved_partial';

  function openSource(id) {
    setSourceKey(id);
    setRead(current => current.includes(id) ? current : [...current, id]);
    setMessage('');
    recordEvent('reviewer_interaction', { action: 'open_source' });
  }

  function review(event) {
    event.preventDefault();
    if (read.length !== sourceReferences.length) {
      setMessage('Open both sources before recording a decision.');
      return;
    }
    if (!isIvory && choice !== amendmentKey) {
      setMessage('Check the later amendment for the clause that changes the French-language scope.');
      return;
    }
    const next = { ...record.reviewedDecision, recordedAt: new Date().toISOString() };
    setDecision(next);
    writeLocal(key, next);
    setMessage(isIvory ? 'Open decision recorded in this browser.' : 'English-only approval recorded in this browser.');
    recordEvent('reviewer_interaction', { action: isIvory ? 'keep_open' : 'approve_partial' });
    requestAnimationFrame(() => decisionHeading.current?.focus());
  }

  function decisionExportUrl() {
    const payload = {
      ...record,
      reviewedDecision: decision,
      decisionHistory: [record.decisionHistory[0], { status: decision.status, actor: decision.reviewer.name, time: decision.recordedAt }],
      exportStatus: { status: 'exported', format: 'application/json', exportedAt: new Date().toISOString() },
    };
    return 'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(payload, null, 2));
  }

  function exportDecision(event) {
    event.currentTarget.href = decisionExportUrl();
    recordEvent('reviewer_interaction', { action: 'export' });
    setMessage('Simulated decision export requested.');
  }

  function reset() {
    setChoice('');
    setSourceKey(null);
    setRead([]);
    setDecision(null);
    writeLocal(key, null);
    setConfirmReset(false);
    setMessage('This fictional case has been reset.');
  }

  return <div className="workbench-grid">
    <aside className="workbench-queue" aria-label="Case queue">
      <div className="workbench-queue__title"><p className="eyebrow">Case queue</p><span>2 fictional records</span></div>
      {fixtures.records.map((item, index) => <a href={'/demo/workbench?case=' + caseKeys[index]} className={item.caseId === caseId ? 'is-active' : ''} aria-current={item.caseId === caseId ? 'page' : undefined} key={item.caseId}><img src={'/media/' + (index ? 'ivory-weather.webp' : 'north-relay.webp')} alt="" width="48" height="48" /><span><strong>{item.title}</strong><small>{index ? 'Open · Missing evidence' : 'Partial offer review'}</small></span></a>)}
      <div className="workbench-queue__foot"><DemoBadge /><a href="/demo/buyer-account">Simulated buyer account</a></div>
    </aside>
    <section className="workbench-main" aria-labelledby="case-title">
      <div className="case-status"><span>{caseId}</span><span className={approved ? 'status status--green' : 'status status--amber'}>{approved ? 'Approved for offer' : isIvory ? 'Open · Missing evidence' : 'Awaiting reviewer'}</span></div>
      <h2 id="case-title">{title}</h2>
      <p className="case-org">{record.organization} · Fictional</p>
      <div className="request-grid">
        {[['Territory', offerRequest.territory], ['Platform', offerRequest.platform], ['Languages', offerRequest.languages.join(', ')], ['Requested window', date(offerRequest.startDate) + ' – ' + date(offerRequest.endDate)]].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
      </div>
      <details className="territory-detail"><summary>View request territory</summary><Territory country={offerRequest.territory} /></details>
      <section className="case-finding">
        <h3>Proposed finding</h3><p>{record.proposedFinding}</p>
        {isIvory ? <div className="missing-evidence"><Icon name="warning-circle" /><div><strong>Executed Schedule B needed</strong><p>{record.unresolvedGap}</p></div></div> : <>
          <LanguageTracks detailed />
          <table className="scope-table"><caption>Offer scope by language</caption><thead><tr><th scope="col">Language</th><th scope="col">Original grant</th><th scope="col">After amendment</th></tr></thead><tbody><tr><th scope="row">English</th><td>Granted</td><td>{approved ? 'Approved for offer' : 'May proceed'}</td></tr><tr><th scope="row">French</th><td>Granted</td><td>Reserved</td></tr></tbody></table>
        </>}
      </section>
    </section>
    <aside className="workbench-sources" aria-labelledby="inspector-title">
      <h3 id="inspector-title">Source inspector</h3>
      <p>Open both executed sources to review the proposed finding.</p>
      {sourceReferences.map(item => <button type="button" className="source-row detailed-source" key={item.sourceId} aria-pressed={sourceKey === item.sourceId} aria-controls="source-excerpt" onClick={() => openSource(item.sourceId)}><Icon name={read.includes(item.sourceId) ? 'check-circle' : 'file-text'} /><span><strong>{item.kind}</strong><small>{item.sourceId} §{item.clause} · {date(item.signedDate)}</small></span></button>)}
      <div id="source-excerpt" className="source-excerpt">
        {source ? <><p className="eyebrow">{source.kind} · {source.version}</p><blockquote>{source.excerpt}</blockquote><p>{source.sourceId} §{source.clause} · Signed {date(source.signedDate)}</p></> : <p>Select a source to read its signed clause.</p>}
      </div>
      <span className="source-count">{read.length} of 2 sources inspected</span>
    </aside>
    <section className="decision-panel">
      <div className="decision-panel__head"><div><p className="eyebrow">Reviewer decision</p><h3 tabIndex="-1" ref={decisionHeading}>{decision ? (approved ? 'Approved for offer · English only' : 'Open · Awaiting executed Schedule B') : 'Review the proposed scope'}</h3></div><span><strong>{assignedReviewer.name}</strong><small>{assignedReviewer.role}</small></span></div>
      {decision ? <>
        <p>{decision.rationale}</p>
        <DefinitionRows rows={approved ? [['Controlling source', amendmentKey + ' §' + decision.controllingSource.clause], ['Released scope', 'English · Canada · SVOD · Jan–Dec 2027'], ['Withheld language', 'French']] : [['Release scope', 'None'], ['Next action', record.nextAction]]} />
        <div className="button-row"><a className="button button--primary" href={decisionExportUrl()} download={'screenavails-demo-' + caseId.toLowerCase() + '.json'} onClick={exportDecision}><Icon name="download-simple" size={18} />Download simulated decision</a><button className="button button--outline" type="button" onClick={() => setConfirmReset(!confirmReset)}>{confirmReset ? 'Cancel reset' : 'Reset case'}</button>{confirmReset && <button className="button button--outline" type="button" onClick={reset}>Confirm reset</button>}</div>
      </> : <form onSubmit={review}>
        {!isIvory && <label className="field controlling-field">Which clause governs the French-language reservation?<select value={choice} onChange={event => setChoice(event.target.value)} required><option value="">Choose a controlling clause</option>{sourceReferences.map(item => <option key={item.sourceId} value={item.sourceId}>{item.kind} · {item.sourceId} §{item.clause}</option>)}</select></label>}
        {isIvory && <p>Keep the decision open and request the missing executed schedule before releasing any scope.</p>}
        <button className="button button--primary" type="submit">{isIvory ? 'Record open decision' : 'Approve English-only offer'}</button>
      </form>}
      <p className="decision-message" role="status">{message}</p>
    </section>
  </div>;
}

export function Workbench() {
  const index = query.get('case') === 'ivory' ? 1 : 0;
  const record = fixtures.records[index];
  return <section className="workbench">
    <div className="workbench__breadcrumb"><a href="/demo">Demo walkthrough</a><span> / </span><span>Workbench</span></div>
    <div className="workbench__header"><div><p className="eyebrow">Rights Availability</p><h1>Evidence workbench</h1><p>Inspect the clauses and record a fictional reviewer decision.</p></div><DemoBadge /></div>
    <WorkbenchCase key={record.caseId} record={record} isIvory={Boolean(index)} />
  </section>;
}

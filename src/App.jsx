import {TeamPage} from './Team.jsx';
import React, { useEffect, useRef, useState } from 'react';
import { BuyerAccount, DemoLanding, Workbench } from './Demo.jsx';
import { Home } from './Home.jsx';
import { FundingNews, News } from './News.jsx';
import { Contact, EvaluationScorecard, Information, Pilot, Platform, Pricing, ProductPage, SignIn, SolutionsPage, SourcesPage } from './Pages.jsx';
import { funding, modules, solutions } from './content.js';
import { useMarketingMotion } from './motion.js';
import { readLocal, recordEvent, writeLocal } from './storage.js';
import { Footer, FundingAnnouncement, Header, LinkButton, PageFrame } from './ui.jsx';

const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
const product = modules.find(item => pathname === '/products/' + item.slug);
const solution = solutions.find(item => pathname === '/solutions/' + item.slug);
const routes = {
  '/platform': [Platform, 'Platform'],
  '/solutions': [SolutionsPage, 'Use cases'],
  '/demo': [DemoLanding, 'Public demo'],
  '/demo/workbench': [Workbench, 'Evidence workbench'],
  '/demo/buyer-account': [BuyerAccount, 'Simulated buyer account'],
  '/pricing': [Pricing, 'Pricing'],
  '/pilot': [Pilot, 'Paid pilot'],
  '/trust': [Information, 'Trust'],
  '/resources/evaluation-scorecard': [EvaluationScorecard, 'Evaluation scorecard'],
  '/sources': [SourcesPage, 'Sources'],
  '/team': [TeamPage, 'Team'],
  '/about': [Information, 'About'],
  '/news': [News, 'News'],
  [funding.path]: [FundingNews, `${funding.amount} in funding from ${funding.investor}`],
  '/contact': [Contact, 'Contact'],
  '/sign-in': [SignIn, 'Workspace access'],
  '/privacy': [Information, 'Privacy'],
  '/terms': [Information, 'Terms'],
};

export function App() {
  const main = useRef(null);
  const offerViewRecorded = useRef(false);
  const [stage, setStage] = useState(0);
  const [motion, setMotion] = useState(() => readLocal('screenavails:motion', !window.matchMedia('(prefers-reduced-motion: reduce)').matches));
  const isHome = pathname === '/';
  const isApp = pathname === '/demo/workbench' || pathname === '/demo/buyer-account';
  const [Page, pageTitle] = routes[pathname] ?? [];
  const [mediaReduced, setMediaReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = event => setMediaReduced(event.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const label = product?.name ?? solution?.name ?? pageTitle;
    if (label) document.title = label + ' · ScreenAvails';
    if (product && !offerViewRecorded.current) {
      recordEvent('offer_view', { module: product.slug, surface: 'module-page' });
      offerViewRecorded.current = true;
    }
  }, [pageTitle]);

  useMarketingMotion(main, motion && !mediaReduced, isApp, setStage);
  const setMotionPreference = value => {
    writeLocal('screenavails:motion', value);
    setMotion(value);
  };

  let content;
  if (isHome) content = <Home stage={stage} onStage={setStage} motion={motion && !mediaReduced} />;
  else if (product) content = <ProductPage module={product} />;
  else if (solution) content = <SolutionsPage solution={solution} />;
  else if (Page) content = <Page pathname={pathname} />;
  else content = <PageFrame title="Page not found." description="Return to ScreenAvails or open the fictional walkthrough." actions={<><LinkButton to="/">Back to ScreenAvails</LinkButton><LinkButton to="/demo" variant="outline">Explore the demo</LinkButton></>} />;

  return <div id="top" className="site-shell" data-motion={motion && !mediaReduced ? 'on' : 'off'}>
    <a className="skip-link" href="#main">Skip to content</a><Header pathname={pathname} />
    <main id="main" ref={main} data-page={product?.slug ?? (pathname.slice(1).replaceAll('/', '-') || 'home')}><FundingAnnouncement />{content}</main>
    <Footer showPilot={isHome} motion={motion && !mediaReduced} setMotion={setMotionPreference} />
  </div>;
}

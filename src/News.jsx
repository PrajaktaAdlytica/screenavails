import React from 'react';
import { funding } from './content.js';
import { LinkButton, PageFrame } from './ui.jsx';

const headline = `ScreenAvails announces ${funding.amount} in funding from ${funding.investor}`;
const summary = 'ScreenAvails helps independent film and television distributors trace licensing decisions to the agreements and amendments that govern them.';

export function News() {
  return <>
    <PageFrame kicker="Company news" title="News from ScreenAvails." />
    <section className="section news-story" aria-label="Latest news">
      <time dateTime={funding.date}>{funding.dateLabel}</time>
      <h2><a href={funding.path}>{headline}</a></h2>
      <p>{summary}</p>
    </section>
  </>;
}

export function FundingNews() {
  return <article>
    <PageFrame kicker="Funding announcement" title={headline} description={summary} />
    <div className="section news-story">
      <p className="news-story__byline">Julianów, Poland · <time dateTime={funding.date}>{funding.dateLabel}</time></p>
      <p>ScreenAvails announced {funding.amount} in funding from <a href={funding.investorUrl}>{funding.investor}</a>. The company is developing software for rights sales and operations teams that license film and television titles across multiple territories.</p>
      <h2>Trace each offer to the governing clause</h2>
      <p>One amendment can change the language, platform or territory a distributor can offer. ScreenAvails uses AI to read agreements and amendments, extract proposed terms and flag possible overlaps. The rights specialist reviews the source clauses and decides what can proceed.</p>
      <p>The ScreenAvails suite covers Rights Intake, Rights Availability, Rights Conflicts and Renewal Planner. Its fictional walkthrough shows how a later amendment reserves French-language streaming rights in Canada and how a reviewer records the remaining English-language offer.</p>
      <LinkButton to="/demo" variant="outline" surface="funding-article">Explore the rights availability demo</LinkButton>
    </div>
  </article>;
}

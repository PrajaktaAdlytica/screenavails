import React, { useEffect } from 'react';
import './team-media/team.css';

const team = [
  {
    id: 'marta-lewandowska',
    name: 'Marta Lewandowska',
    role: 'Founder · Rights Operations',
    bio: 'Marta defines the questions ScreenAvails helps a rights desk answer: where a title can be offered, when the rights are available, and what exclusivity limits apply.',
    ratio: '0.583333',
    sheetWidth: '307.14286%',
    shift: '0%',
  },
  {
    id: 'adam-owusu',
    name: 'Adam Owusu',
    role: 'Rights Data Lead',
    bio: 'Adam links changes in title, territory and window to the source agreements, so a reviewer can trace an availability decision back to the contract.',
    ratio: '0.587240',
    sheetWidth: '305.09978%',
    shift: '-33.64826%',
  },
  {
    id: 'selin-demir',
    name: 'Selin Demir',
    role: 'Product Design Lead',
    bio: 'Selin designs how a rights team compares amendments, sees what changed, and finds the clause that controls the offer.',
    ratio: '0.582031',
    sheetWidth: '307.82998%',
    shift: '-67.51453%',
  },
];

function TeamPortrait({ person }) {
  const crop = {
    '--ratio': person.ratio,
    '--sheet-width': person.sheetWidth,
    '--shift': person.shift,
    '--sheet-height': '100%',
    '--shift-y': '0%',
  };

  return (
    <span className="photo" aria-hidden="true" style={crop}>
      <span className="photo-crop">
        <span className="sheet" />
      </span>
    </span>
  );
}

export function TeamSection() {
  return (
    <section className="team-kit site screen" id="meet-the-team" aria-labelledby="team-title">
      <div className="layout home">
        <div className="team-intro">
          <h2 id="team-title">The people behind the rights review.</h2>
          <p>Rights operations and the details that determine what can actually go into an offer.</p>
        </div>
        <div className="roster">
          {team.map((person, index) => (
            <a key={person.id} className={`profile profile-${index}`} href={`/team/#${person.id}`}>
              <TeamPortrait person={person} />
              <div className="identity">
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </div>
              <span className="arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <div className="team-actions">
          <a href="/team/">View team page <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}

function TeamProfile({ person, featured = false }) {
  return (
    <article
      className={featured ? 'team-profile team-profile--featured' : 'team-profile'}
      id={person.id}
      tabIndex={-1}
      aria-labelledby={`${person.id}-name`}
    >
      <TeamPortrait person={person} />
      <div className="team-profile__copy">
        <p className="team-profile__role">{person.role}</p>
        <h2 id={`${person.id}-name`}>{person.name}</h2>
        <p className="team-profile__bio">{person.bio}</p>
      </div>
    </article>
  );
}

export function TeamPage() {
  const [founder, ...colleagues] = team;

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!team.some(person => person.id === id)) return;
    const profile = document.getElementById(id);
    profile.focus({ preventScroll: true });
    profile.scrollIntoView();
  }, []);
  return (
    <section className="team-kit site screen" aria-labelledby="team-title">
      <div className="team-editorial">
        <header className="team-editorial__header">
          <nav className="team-editorial__company" aria-label="Company pages">
            <a href="/about">About ScreenAvails</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Team</span>
          </nav>
          <div className="team-editorial__intro">
            <h1 id="team-title">The people behind the rights review.</h1>
            <p>We bring rights operations, data, and design together to help film and TV teams decide what they can offer.</p>
          </div>
        </header>

        <TeamProfile person={founder} featured />
        <div className="team-editorial__colleagues">
          {colleagues.map(person => <TeamProfile key={person.id} person={person} />)}
        </div>

        <div className="team-editorial__next">
          <a href="/demo/workbench">Explore the rights review <span aria-hidden="true">↗</span></a>
          <a href="/contact">Contact the team <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}

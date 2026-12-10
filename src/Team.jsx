import React from 'react';

export function TeamSection() {
  return (
<section className="team-kit site screen" id="meet-the-team" aria-labelledby="team-title">
<div className="layout home">
<div className="team-intro">
<h2 id="team-title">The people behind the rights review.</h2>
<p>Rights operations and the details that determine what can actually go into an offer.</p>
</div>
<div className="roster">
<a className="profile profile-0" href="/team/">
<span className="photo" aria-hidden="true" style={{"--ratio": "0.583333", "--sheet-width": "307.14286%", "--shift": "0.00000%", "--sheet-height": "100.00000%", "--shift-y": "0.00000%"}}>
<span className="photo-crop">
<span className="sheet">
</span>
</span>
</span>
<div className="identity">
<h3>Marta Lewandowska</h3>
<p>Founder · Rights Operations</p>
</div>
<span className="arrow" aria-hidden="true">↗</span>
</a>
<a className="profile profile-1" href="/team/">
<span className="photo" aria-hidden="true" style={{"--ratio": "0.587240", "--sheet-width": "305.09978%", "--shift": "-33.64826%", "--sheet-height": "100.00000%", "--shift-y": "0.00000%"}}>
<span className="photo-crop">
<span className="sheet">
</span>
</span>
</span>
<div className="identity">
<h3>Adam Owusu</h3>
<p>Rights Data Lead</p>
</div>
<span className="arrow" aria-hidden="true">↗</span>
</a>
<a className="profile profile-2" href="/team/">
<span className="photo" aria-hidden="true" style={{"--ratio": "0.582031", "--sheet-width": "307.82998%", "--shift": "-67.51453%", "--sheet-height": "100.00000%", "--shift-y": "0.00000%"}}>
<span className="photo-crop">
<span className="sheet">
</span>
</span>
</span>
<div className="identity">
<h3>Selin Demir</h3>
<p>Product Design Lead</p>
</div>
<span className="arrow" aria-hidden="true">↗</span>
</a>
</div>
<div className="team-actions">
<a href="/team/">View team page <span aria-hidden="true">↗</span>
</a>
</div>
</div>
</section>
  );
}

export function TeamPage() {
  return (
<section className="team-kit site screen" id="meet-the-team" aria-labelledby="team-title">
<div className="layout team">
<div className="team-intro">
<h1 id="team-title">The people behind the rights review.</h1>
<p>Rights operations and the details that determine what can actually go into an offer.</p>
</div>
<div className="roster">
<article className="profile profile-0" id="screen-person-0">
<span className="photo" aria-hidden="true" style={{"--ratio": "0.583333", "--sheet-width": "307.14286%", "--shift": "0.00000%", "--sheet-height": "100.00000%", "--shift-y": "0.00000%"}}>
<span className="photo-crop">
<span className="sheet">
</span>
</span>
</span>
<div className="identity">
<h3>Marta Lewandowska</h3>
<p>Founder · Rights Operations</p>
<p className="bio">Defines the territory, window and exclusivity questions behind a rights review.</p>
</div>
</article>
<article className="profile profile-1" id="screen-person-1">
<span className="photo" aria-hidden="true" style={{"--ratio": "0.587240", "--sheet-width": "305.09978%", "--shift": "-33.64826%", "--sheet-height": "100.00000%", "--shift-y": "0.00000%"}}>
<span className="photo-crop">
<span className="sheet">
</span>
</span>
</span>
<div className="identity">
<h3>Adam Owusu</h3>
<p>Rights Data Lead</p>
<p className="bio">Links title, territory and window changes to the contract behind each decision.</p>
</div>
</article>
<article className="profile profile-2" id="screen-person-2">
<span className="photo" aria-hidden="true" style={{"--ratio": "0.582031", "--sheet-width": "307.82998%", "--shift": "-67.51453%", "--sheet-height": "100.00000%", "--shift-y": "0.00000%"}}>
<span className="photo-crop">
<span className="sheet">
</span>
</span>
</span>
<div className="identity">
<h3>Selin Demir</h3>
<p>Product Design Lead</p>
<p className="bio">Designs how rights teams compare amendments and inspect the controlling clause.</p>
</div>
</article>
</div>
<div className="team-actions">
<a href="/#meet-the-team">
<span aria-hidden="true">←</span> Homepage section</a>
</div>
</div>
</section>
  );
}

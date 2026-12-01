import React from 'react';

export const fundingPath = '/news/redqueen-fund-investment';
export const annualPrice = new Intl.NumberFormat('cs-CZ', {
  style: 'currency', currency: 'CZK', currencyDisplay: 'code', maximumFractionDigits: 0
}).format(48000);

export function FundingNotice() {
  return <a className="funding-notice" href={fundingPath}>
    <time dateTime="2026-04-15">15. 4. 2026</time>
    <span>RescanDesk raises USD 750,000 from RedQueen Fund <span aria-hidden="true">↗</span></span>
  </a>;
}

export function CompanyAddress() {
  return <address className="company-address">
    Pod Čimickým hájem 224/10<br/>181 00&nbsp; Praha<br/>CZECHIA
    <span className="company-email">hello@rescandesk.com</span>
  </address>;
}

export function FundingArticle() {
  return <article className="news-article container">
    <header>
      <p className="eyebrow">Company news · <time dateTime="2026-04-15">15. 4. 2026</time> · Praha, Czechia</p>
      <h1>RescanDesk raises USD 750,000 from RedQueen Fund</h1>
    </header>
    <p>RescanDesk has raised USD 750,000 from RedQueen Fund. The Prague-based startup is developing software that helps digital pathology labs decide which slides need another scan.</p>
    <h2>One decision for each slide</h2>
    <p>A scanner can flag a blurred region while a technician records the same problem in a shift note. When those records travel separately, the next reviewer may have to retrieve the slide twice or work out who owns the rescan.</p>
    <p>RescanDesk’s proposed Rescan Queue brings the original scan, scanner alerts and reviewer history into one record. Technicians can compare the evidence, merge duplicate requests and assign a priority. If an overview image is missing, they can leave the case open for the next shift.</p>
    <p>The public walkthrough uses fictional slides from two scanners. Lab staff retain authority over technical acceptance and rescans.</p>
    <div className="row-actions"><a className="button primary" href="/demo/rescan-queue">Explore Rescan Queue</a><a className="text-link" href="https://redqueenfund.com/">About RedQueen Fund</a></div>
  </article>;
}

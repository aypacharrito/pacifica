import Link from "next/link";
import InteractiveSections from "./interactive-sections";
import { auth } from "@clerk/nextjs/server";

const features = [
  ["✓", "Driver-focused support", "A clear path forward when a ticket puts your license at risk."],
  ["♙", "Independent attorneys", "Attorney services are provided through a separate engagement."],
  ["▣", "Secure & private", "Your documents stay organized in one protected place."],
  ["◇", "Clear access pricing", "$529.88 for the first year, including a one-time $50 setup fee. Annual service continues at $479.88."],
];

export default async function Home() {
  const { userId } = await auth();
  return (
    <main>
      <section className="hero-shell">
        <header className="site-header">
          <Link href="/" className="brand">Pacifica</Link>
          <nav aria-label="Main navigation">
            <a href="#access">Legal Access</a><a href="#how">How it works</a><a href="#attorneys">Attorney Network</a><a href="#resources">Resources</a><a href="#about">About</a>
          </nav>
          <Link className="login-link" href="/portal">{userId ? "Client portal" : "Client login"}</Link>
        </header>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Tickets handled. Licenses defended.</p>
            <h1>Legal support<br/>for the road<br/>ahead.</h1>
            <span className="gold-rule" />
            <p className="lede">One account for organized ticket intake,<br/>secure documents, and independent attorney services.</p>
            <div className="hero-actions">
              {userId ? (
                <Link className="button button-gold" href="/portal">Go to client portal</Link>
              ) : (
                <>
                  <Link className="button button-gold" href="/portal">Create an account</Link>
                  <Link className="button button-outline" href="/portal">Client login</Link>
                </>
              )}
            </div>
          </div>

          <div className="public-assurance" aria-label="Pacifica service promise">
            <span className="assurance-mark">✦</span>
            <p>YOUR PACIFICA ACCESS</p>
            <h2>One account.<br/>One organized place<br/>for every legal matter.</h2>
            <ul><li>Submit a ticket or driver-license concern</li><li>Upload documents and photographs securely</li><li>Follow your matter and service status</li></ul>
            <small>Account information is only visible after secure sign-in.</small>
          </div>
        </div>
      </section>

      <section className="trust-strip" id="access">
        {features.map(([icon,title,text])=><article key={title}><span>{icon}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
      </section>

      <section className="how-section" id="how">
        <div><p className="eyebrow dark">Pacifica in action</p><h2>From a new ticket to<br/>a clear next step—quickly.</h2></div>
        <ol><li><b>01</b><span><strong>Tell us what happened</strong>Open a new matter from your account.</span></li><li><b>02</b><span><strong>Upload your documents</strong>Add tickets, notices, photos, and other evidence.</span></li><li><b>03</b><span><strong>Review attorney options</strong>If representation is available, engage an independent attorney under a separate agreement.</span></li></ol>
      </section>
      <InteractiveSections />
      <section className="attorney-network" id="attorneys">
        <div className="network-copy"><p className="eyebrow">Pacifica attorney network</p><h2>Help clients.<br/>Grow your practice.</h2><p>Pacifica works with independent attorneys interested in reviewing organized traffic and misdemeanor matters. Every representation requires the attorney’s acceptance and a separate attorney-client agreement.</p><Link href="/attorney-network/apply" className="button button-gold">Apply to join the network</Link></div>
        <div className="network-benefits"><article><span>01</span><div><h3>Choose your practice areas</h3><p>Receive matters that align with your experience, licensing, and availability.</p></div></article><article><span>02</span><div><h3>Organized client intake</h3><p>Review the client’s description, deadlines, and uploaded documents in one secure place.</p></div></article><article><span>03</span><div><h3>Direct case communication</h3><p>Connect with assigned clients and keep the Pacifica team informed of important status changes.</p></div></article><article><span>04</span><div><h3>Simplified administration</h3><p>Manage assignments and supporting records without chasing documents across separate inboxes.</p></div></article></div>
      </section>
      <section className="partner-band"><div><p className="eyebrow dark">Offer Pacifica</p><h2>Modern legal access for your organization or community.</h2></div><div className="partner-options"><article><b>Employers</b><p>Offer organized traffic-ticket support as a voluntary employee service.</p><a href="mailto:pacificalegalinsurance@gmail.com?subject=Employer%20Partnership">Explore Pacifica for employers →</a></article><article><b>Agencies</b><p>Introduce clients to focused ticket intake and independent attorney services.</p><a href="mailto:pacificalegalinsurance@gmail.com?subject=Agency%20Partnership">Work with Pacifica →</a></article><article><b>Organizations</b><p>Create a tailored Pacifica program for associations, groups, and partners.</p><a href="mailto:pacificalegalinsurance@gmail.com?subject=Organization%20Partnership">Discuss a partnership →</a></article></div></section>
      <section className="about-section" id="about">
        <div><p className="eyebrow dark">About Pacifica</p><h2>Practical legal support built around real life.</h2></div>
        <div><p>Pacifica was created to make everyday legal support easier to understand, access, and manage. Clients have one organized place to submit a concern, upload important documents, follow their matter, and stay connected with the professionals handling it.</p><p>Pacifica is a legal-access and administrative platform, not an insurance company or law firm. Pacifica service fees pay for technology, intake, document organization, and administrative services. Attorney representation is separate and requires an independent attorney’s acceptance, a separate agreement, and a case-specific attorney fee.</p><Link href="/portal" className="text-link">Get started →</Link></div>
      </section>
      <footer><div><Link href="/" className="brand">Pacifica</Link><p>Tickets handled. Licenses defended.</p></div><div><b>Explore</b><a href="#access">Legal Access</a><a href="#attorneys">Attorney Network</a><a href="#resources">Resources</a><a href="#about">About</a></div><div><b>Clients</b><Link href="/portal">Client login</Link><Link href="/portal">Submit a legal matter</Link></div><small>© 2026 Pacifica. All rights reserved. Pacifica is not an insurance company or law firm and does not reimburse legal fees, pay claims, guarantee representation, or guarantee an outcome. Each attorney is independent and provides legal services only under a separate attorney-client agreement. Case-specific attorney fees are separate from Pacifica service fees. Educational material is not legal advice.</small></footer>
    </main>
  );
}

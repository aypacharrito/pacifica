import Link from "next/link";

export default function AttorneyFeesPage() {
  return <main className="legal-public-page"><header><Link href="/" className="brand">Pacifica</Link><Link href="/portal" className="login-link">Client portal</Link></header><section>
    <p className="eyebrow dark">CASE-SPECIFIC LEGAL SERVICES</p><h1>Attorney fees</h1><p className="legal-intro">Attorney services are separate from Pacifica. A case-specific fee applies only after an independent attorney accepts the matter and enters into a separate attorney-client agreement with the client.</p>
    <div className="deductible-grid"><article><span>Traffic or infraction matter</span><b>$250</b><p>Attorney fee per accepted matter.</p></article><article><span>Misdemeanor matter</span><b>$750</b><p>Attorney fee per accepted matter.</p></article></div>
    <article className="deductible-terms"><h2>How attorney fees work</h2><ul><li>An independent attorney decides whether to accept each matter.</li><li>The $250 traffic or infraction fee and $750 misdemeanor fee are separate from Pacifica service charges.</li><li>Representation begins only after the attorney accepts the matter and the client signs the attorney’s separate agreement.</li><li>The attorney agreement controls the exact scope of legal services and payment terms.</li><li>Each incident, citation, charge, case, or proceeding may require a separate attorney agreement and fee.</li><li>Fines, penalties, bail, bonds, restitution, court costs, filing fees, towing, experts, investigators, travel, and other third-party expenses are not included unless the attorney agreement expressly states otherwise.</li><li>Submitting a matter through Pacifica does not create an attorney-client relationship, guarantee acceptance, or guarantee an outcome.</li></ul></article>
    <p className="legal-links"><Link href="/terms">Full terms and conditions</Link> · <Link href="/portal">Return to portal</Link></p>
  </section></main>;
}

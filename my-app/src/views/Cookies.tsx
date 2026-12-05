import { Link } from "@/components/site/Link";
import { InfoPage } from "@/components/site/InfoPage";

export default function Cookies() {
  return (
    <InfoPage eyebrow="Legal" title="Cookie policy" updated="December 2026"
      intro="We keep cookies and browser storage to what the site needs to work."
      sections={[
        { heading: "Strictly necessary", body: <ul><li>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</li><li>When you sign in, your browser stores a sign-in session so you stay logged in.</li><li>Your shopping bag is saved in your browser so items stay there between visits.</li></ul> },
        { heading: "Analytics", body: <p>Our visitor analytics uses no cookies and stores nothing on your device. See our <Link to="/privacy">privacy policy</Link> for details.</p> },
        { heading: "Managing storage", body: <p>You can clear cookies and site data in your browser settings. Doing so will sign you out and empty your bag.</p> },
      ]} />
  );
}

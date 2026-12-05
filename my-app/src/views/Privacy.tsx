import { Link } from "@/components/site/Link";
import { InfoPage } from "@/components/site/InfoPage";

export default function Privacy() {
  return (
    <InfoPage eyebrow="Legal" title="Privacy policy" updated="December 2026"
      intro="JUSTFARUQINNIT (JFI) respects your privacy. This policy explains what personal information we collect and how we use it."
      sections={[
        { heading: "What we collect", body: <ul><li>Account details: your name, email address, phone number (optional) and password, or your Google or Lovable account details if you sign in with them.</li><li>Your wishlist and order history.</li><li>Messages you send us through the contact form.</li><li>Your email address if you subscribe to our newsletter, with your consent.</li></ul> },
        { heading: "How we use it", body: <p>To run your account, process and deliver orders, answer your questions and, if you've agreed, send you news about JFI. You can unsubscribe at any time.</p> },
        { heading: "Website analytics", body: <><p>We count basic visit statistics for every visitor: pages visited, where you came from, your country, browser, operating system and device type, time on page, page speed and errors. We also record clicks, unless your browser sends a Global Privacy Control signal.</p><p>This analytics uses no cookies, stores nothing on your device, doesn't keep IP addresses and doesn't identify you. Detailed data is kept for 90 days and daily summaries for a year. Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Lovable's privacy policy</a> explains how it handles it.</p></> },
        { heading: "Who we share it with", body: <ul><li>Our hosting and database provider, which stores account, wishlist and order data.</li><li>Google, if you choose to sign in with Google.</li><li>Google Fonts, which serves our website font; your browser connects to Google to load it.</li></ul> },
        { heading: "Your rights", body: <p>Under UK data protection law you can ask to access, correct or delete your personal information, or object to how we use it. <Link to="/contact">Contact us</Link> to make a request. You can also complain to the Information Commissioner's Office (ico.org.uk).</p> },
        { heading: "Cookies and storage", body: <p>See our <Link to="/cookies">cookie policy</Link>.</p> },
      ]} />
  );
}

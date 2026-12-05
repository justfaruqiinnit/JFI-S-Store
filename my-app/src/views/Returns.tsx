import { Link } from "@/components/site/Link";
import { InfoPage } from "@/components/site/InfoPage";

export default function Returns() {
  return (
    <InfoPage eyebrow="Help" title="Returns and refunds" intro="Not quite right? You can return items within 14 days of delivery."
      sections={[
        { heading: "What you can return", body: <><p>Items must be unworn, unwashed and in their original condition with tags attached.</p><p>This doesn't affect your statutory rights, including your right to cancel an online order under UK consumer law.</p></> },
        { heading: "How to return", body: <p><Link to="/contact">Contact us</Link> with your order number and the items you'd like to return, and we'll send you instructions.</p> },
        { heading: "Refunds", body: <p>Once we receive and check your return, we'll refund you to your original payment method within 14 days.</p> },
        { heading: "Faulty items", body: <p>If something arrives faulty or damaged, contact us and we'll arrange a replacement or full refund.</p> },
      ]} />
  );
}

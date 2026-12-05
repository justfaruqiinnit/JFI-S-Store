import { Link } from "@/components/site/Link";
import { InfoPage } from "@/components/site/InfoPage";

export default function Delivery() {
  return (
    <InfoPage eyebrow="Help" title="Delivery information" intro="We deliver across the United Kingdom with tracked delivery."
      sections={[
        { heading: "Where we deliver", body: <p>We currently deliver to addresses in the United Kingdom only.</p> },
        { heading: "Delivery costs and times", body: <p>UK delivery is a flat £3.99 per order, and every order is packed in a custom JFI bag. Estimated delivery times are shown at checkout before you pay.</p> },
        { heading: "Tracking your order", body: <p>Once your order is dispatched you'll receive a confirmation email with tracking details. Signed-in customers can also see their orders in <Link to="/account">My account</Link>.</p> },
        { heading: "Problems with delivery", body: <p>If your parcel is late or arrives damaged, please <Link to="/contact">contact us</Link> and we'll help.</p> },
      ]} />
  );
}

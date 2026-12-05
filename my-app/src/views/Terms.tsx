import { Link } from "@/components/site/Link";
import { InfoPage } from "@/components/site/InfoPage";

export default function Terms() {
  return (
    <InfoPage eyebrow="Legal" title="Terms and conditions" updated="December 2026"
      intro="These terms apply when you use this website and place an order with JUSTFARUQINNIT (JFI). Please read them before ordering."
      sections={[
        { heading: "Ordering", body: <p>When you place an order you're offering to buy the products. A contract is formed when we confirm dispatch. We may decline an order, for example if an item is out of stock or a price was shown in error.</p> },
        { heading: "Prices and payment", body: <p>Prices are shown in pounds sterling (£) and include VAT where applicable. Delivery charges are shown at checkout.</p> },
        { heading: "Delivery", body: <p>See our <Link to="/delivery">delivery information</Link>.</p> },
        { heading: "Returns and cancellations", body: <p>See our <Link to="/returns">returns and refunds policy</Link>. Your statutory rights are not affected.</p> },
        { heading: "Your account", body: <p>You're responsible for keeping your login details secure and for activity on your account.</p> },
        { heading: "Intellectual property", body: <p>The JFI name, logo, designs, images and content on this site belong to JUSTFARUQINNIT and may not be used without permission.</p> },
        { heading: "Governing law", body: <p>These terms are governed by the laws of England and Wales.</p> },
        { heading: "Contact", body: <p>Questions about these terms? <Link to="/contact">Contact us</Link>.</p> },
      ]} />
  );
}

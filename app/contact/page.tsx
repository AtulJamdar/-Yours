// app/contact/page.tsx — asli contact details aur backend form baad me. Abhi koi fake form nahi.
import Button from "@/components/Button";
import PageIntro, { PlaceholderBox } from "@/components/PageIntro";

export default function ContactPage() {
  return (
    <PageIntro title="Contact Us" subtitle="For custom orders, bulk orders and business enquiries.">
      <PlaceholderBox>Contact details to be added. Contact form will be connected with backend.</PlaceholderBox>
      <Button href="/" className="mt-10">
        Back to Home
      </Button>
    </PageIntro>
  );
}

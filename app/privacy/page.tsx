import PolicyPage from "@/components/PolicyPage";
export const metadata = { title: "Privacy", description: "How Jacket Junction uses your order details." };
export default function Page() {
  return <PolicyPage title="Privacy">
    <p>When you order, we collect your name, phone number and delivery address only to confirm and deliver your jacket.</p>
    <p>We do not sell your details. We share only what the delivery service needs to bring your parcel to you.</p>
    <p>Want your details removed after delivery? Message us on WhatsApp and we will delete them.</p>
  </PolicyPage>;
}

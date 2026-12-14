import PolicyPage from "@/components/PolicyPage";
export const metadata = { title: "Size Exchange", description: "Wrong size? Message Jacket Junction on WhatsApp and we will help you exchange." };
export default function Page() {
  return <PolicyPage title="Size exchange">
    <p>Ordered the wrong size? Message us on WhatsApp within <strong>3 days</strong> of delivery, with your order details and the size you need.</p>
    <p>The jacket must be unworn, unwashed and in the condition it arrived. We will confirm the exchange and the delivery arrangement with you before you send anything back.</p>
    <p>To avoid a wrong size, check the size guide on the homepage or ask us on WhatsApp before ordering — we are happy to help you choose.</p>
  </PolicyPage>;
}

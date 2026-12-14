import PolicyPage from "@/components/PolicyPage";
export const metadata = { title: "Delivery Policy", description: "Jacket Junction delivery: Rs. 400 island-wide, 3 days, Cash on Delivery." };
export default function Page() {
  return <PolicyPage title="Delivery policy">
    <p>We deliver anywhere in Sri Lanka. Delivery charge is <strong>Rs. 400</strong> and your jacket arrives in <strong>3 days</strong>.</p>
    <p>Payment is <strong>Cash on Delivery</strong> — you pay in cash when your parcel arrives. Nothing to pay in advance.</p>
    <p>We confirm every order first by phone or WhatsApp before sending. Please keep your phone reachable so delivery is not delayed.</p>
  </PolicyPage>;
}

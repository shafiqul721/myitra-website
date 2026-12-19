import Link from "next/link";
import Logo from "./Logo";

const CONTACT = {
  company: "Myitra Social Organization Sdn Bhd.",
  address: "", // fill in
  email: "", // fill in
  hours: "Open from Monday to Saturday, 10am to 6pm.",
};

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Products" },
  { href: "/contact", label: "Contact Us" },
  { href: "/stories", label: "Stories" },
];

export default function Footer() {
  return (
    <footer className="bg-forest font-nav text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
        <div className="space-y-3">
          <Logo />
          <p>All Rights Reserved</p>
          <Link href="/privacy" className="block hover:underline">Privacy Policy</Link>
          <Link href="/terms" className="block hover:underline">Terms Of Service</Link>
          <Link href="/refund" className="block hover:underline">Refund Policy</Link>
        </div>

        <div>
          <h2 className="mb-4 text-3xl">QUICK LINKS</h2>
          <ul className="space-y-3">
            {quickLinks.map(({ href, label }) => (
              <li key={label}>
                <Link href={href} className="hover:underline">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-3xl">Contact Us</h2>
          <p>{CONTACT.company}</p>
          {CONTACT.address && <p>Address: {CONTACT.address}</p>}
          {CONTACT.email && <p>Email: {CONTACT.email}</p>}
          <p>{CONTACT.hours}</p>
        </div>
      </div>
    </footer>
  );
}

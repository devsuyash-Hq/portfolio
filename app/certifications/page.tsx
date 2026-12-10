import Image from "next/image";
import { certifications } from "../data/certifications";

export const metadata = {
  title: "Certifications | Suyash",
};

export default function CertificationsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-bold mb-8">Certifications</h1>

      <div className="grid gap-6 md:grid-cols-2">
        {certifications.map((c) => (
          <div key={c.title} className="rounded-xl border p-4 shadow-sm">
            <Image
              src={c.image}
              alt={c.title}
              width={600}
              height={400}
              className="w-full h-auto rounded-lg mb-4"
            />
            <h2 className="text-xl font-semibold">{c.title}</h2>
            <p className="text-sm text-gray-500">{c.issuer}</p>
            <p className="text-sm text-gray-500 mb-3">{c.date}</p>
            <p>{c.detail}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
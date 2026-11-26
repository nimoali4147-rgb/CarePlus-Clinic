
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Mail,
  Phone,
  MapPin,
  Clock3,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const contactItems = [
  {
    icon: Phone,
    title: "Phone support",
    value: "+254 700 123 456",
    description: "For appointment and clinic enquiries.",
  },
  {
    icon: Mail,
    title: "Email enquiries",
    value: "support@careplus.clinic",
    description: "Send questions or feedback to our team.",
  },
  {
    icon: MapPin,
    title: "Clinic location",
    value: "Medical Plaza, Wing A, 4th Floor",
    description: "Nairobi, Kenya",
  },
];

export default function Contact() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--cp-bg)]">
      <Navbar hideHero />

      <main className="flex-1">
        {/* Contact Hero */}
        <section className="cp-contact-hero">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
            <span className="cp-eyebrow">Contact CarePlus</span>

            <h1 className="mt-5 max-w-3xl font-serif text-4xl font-bold leading-tight text-[var(--cp-text)] md:text-5xl">
              We’re here to help you take the next step.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 cp-muted">
              Whether you need help finding a specialist, understanding the
              appointment process or accessing your patient portal, our team
              is ready to guide you.
            </p>
          </div>
        </section>

        {/* Contact Details */}
        <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10">
          <div className="grid gap-5 md:grid-cols-3">
            {contactItems.map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.title} className="cp-feature-card">
                  <span className="cp-feature-icon">
                    <Icon className="h-5 w-5" />
                  </span>

                  <h2 className="mt-5 text-base font-bold text-[var(--cp-text)]">
                    {item.title}
                  </h2>

                  <p className="mt-2 break-words text-sm font-bold text-rose-800 dark:text-rose-200">
                    {item.value}
                  </p>

                  <p className="mt-2 text-xs leading-6 cp-muted">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Contact Information */}
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-[26px] border border-[var(--cp-border)] bg-[var(--cp-surface)] p-7 shadow-sm md:p-9">
              <span className="cp-eyebrow">Get in touch</span>

              <h2 className="mt-4 font-serif text-2xl font-bold text-[var(--cp-text)]">
                How can we support you?
              </h2>

              <p className="mt-3 text-sm leading-7 cp-muted">
                For appointment changes, please sign in to your patient
                portal. For general enquiries, contact the clinic using
                the details on this page.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/doctors" className="cp-about-primary">
                  Find a doctor
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link to="/login" className="cp-about-secondary">
                  Patient sign in
                </Link>
              </div>
            </div>

            {/* Clinic Information */}
            <div className="rounded-[26px] bg-rose-950 p-7 text-white shadow-lg md:p-9">
              <Clock3 className="h-7 w-7 text-amber-300" />

              <h2 className="mt-4 font-serif text-2xl font-bold text-white">
                Clinic information
              </h2>

              <div className="mt-5 space-y-4 text-sm text-rose-100">
                <p>
                  <strong className="text-white">Appointments:</strong>
                  <br />
                  Request a visit online and wait for clinic confirmation.
                </p>

                <p>
                  <strong className="text-white">Portal access:</strong>
                  <br />
                  Review your appointments and personal records after
                  signing in.
                </p>

                <p>
                  <strong className="text-white">Privacy:</strong>
                  <br />
                  Never share your password or verification codes with anyone.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-white/15 pt-5 text-xs text-rose-200">
                <ShieldCheck className="h-4 w-4 shrink-0 text-amber-300" />
                Your account protects access to your personal information.
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

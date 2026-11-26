import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ShieldCheck, Users, Clock3, HeartHandshake, Stethoscope, CalendarCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import clinicImage from "../assets/bg.png";
import { Link } from "react-router-dom";

export default function About() {
  const values = [
    [HeartHandshake, "Compassion first", "We believe every patient deserves to be heard, respected and treated with care."],
    [ShieldCheck, "Privacy and trust", "Patient information should be handled responsibly and shown only to authorised people."],
    [Clock3, "Care made convenient", "Clear appointment requests and status updates help patients plan their visits."],
  ];
  return (
    <div className="flex min-h-screen flex-col bg-[var(--cp-bg)]">
      <Navbar hideHero/>
      <main className="flex-1">
        <section className="cp-about-hero">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1fr_.9fr] lg:items-center lg:px-10 lg:py-20">
            <div>
              <span className="cp-eyebrow">About CarePlus Clinic</span>
              <h1 className="mt-5 max-w-2xl font-serif text-4xl font-bold leading-tight text-[var(--cp-text)] md:text-5xl">Better-connected care, centred around people.</h1>
              <p className="mt-5 max-w-xl text-base leading-8 cp-muted">CarePlus brings patients and clinic teams together through a clear digital experience for discovering specialists, requesting appointments and keeping track of healthcare information.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/doctors" className="cp-about-primary">Meet our doctors <ArrowRight className="h-4 w-4"/></Link>
                <Link to="/contact" className="cp-about-secondary">Talk to our team</Link>
              </div>
            </div>
            <div className="relative">
              <img src={clinicImage} alt="CarePlus healthcare environment" className="h-[330px] w-full rounded-[28px] object-cover shadow-xl lg:h-[390px]"/>
              <div className="absolute -bottom-5 -left-4 rounded-2xl border border-[var(--cp-border)] bg-[var(--cp-surface)] p-4 shadow-lg sm:left-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#9B6374]">Our promise</p>
                <p className="mt-1 text-sm font-bold text-[var(--cp-text)]">A clearer path to care</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div><span className="cp-eyebrow">Who we are</span><h2 className="mt-4 font-serif text-3xl font-bold text-[var(--cp-text)]">A clinic experience designed to feel simpler.</h2></div>
            <div className="space-y-4 text-sm leading-8 cp-muted">
              <p>Finding the right care can involve many separate steps. CarePlus is designed to bring key parts of that journey into one organised place, from exploring medical specialties to requesting a visit and following its progress.</p>
              <p>Our platform supports patients, doctors and clinic administrators with role-specific workspaces. Each person sees the tools and information needed for their responsibilities, while access to personal clinical information remains restricted.</p>
            </div>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map(([Icon,title,body]) => <article key={title} className="cp-feature-card"><span className="cp-feature-icon"><Icon className="h-5 w-5"/></span><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-7 cp-muted">{body}</p></article>)}
          </div>
        </section>

        <section className="cp-process-section">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
            <div className="max-w-2xl"><span className="cp-eyebrow">How CarePlus helps</span><h2 className="mt-4 font-serif text-3xl font-bold text-[var(--cp-text)] md:text-4xl">One connected experience for every role.</h2><p className="mt-3 text-sm leading-7 cp-muted">Patients, clinicians and administrators each have a dedicated workspace designed around their day-to-day needs.</p></div>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {[
                [Users,"For patients","Discover doctors, request appointments, follow updates and access your own medical records."],
                [Stethoscope,"For doctors","Review assigned appointments, manage availability and document completed consultations."],
                [CalendarCheck,"For clinic teams","Coordinate appointment requests, manage clinic information and review operational activity."]
              ].map(([Icon,title,body]) => <div key={title} className="cp-step-card"><Icon className="h-6 w-6 text-[#8A3450]"/><h3 className="mt-4 font-bold text-[var(--cp-text)]">{title}</h3><p className="mt-2 text-sm leading-7 cp-muted">{body}</p></div>)}
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10"><div className="cp-home-cta rounded-[28px] p-8 md:p-10"><div className="max-w-2xl"><CheckCircle2 className="h-7 w-7 text-[#D4A85F]"/><h2 className="mt-4 font-serif text-3xl font-bold text-white">Your healthcare journey starts here.</h2><p className="mt-3 text-sm leading-7 text-[#F2DDE2]">Explore available specialists and choose the next step that works for you.</p><Link to="/doctors" className="cp-hero-primary mt-6">Browse doctors <ArrowRight className="h-4 w-4"/></Link></div></div></section>
      </main>
      <Footer/>
    </div>
  );
}

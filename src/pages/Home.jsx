import Navbar from "../components/Navbar";
import Cards from "../components/Cards";
import Footer from "../components/Footer";
import Specialties from "../components/Specialties";
import { ShieldCheck, CalendarCheck, HeartHandshake, ClipboardList, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--cp-bg)]">
      <Navbar />
      <main className="flex-1">
        <Cards />
        <Specialties />

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="cp-eyebrow">A simpler way to manage your health</span>
            <h2 className="cp-section-title mt-4">Healthcare that fits around your life</h2>
            <p className="mt-4 text-sm leading-7 cp-muted">From finding the right specialist to keeping track of your visits, CarePlus brings the essential parts of your clinic journey together.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              [CalendarCheck, "Easy appointment requests", "Find a specialist and request a visit using a clear, guided booking process."],
              [ShieldCheck, "Private patient access", "Your personal appointment and clinical information is available through your secure account."],
              [ClipboardList, "Organised health history", "Keep consultation records and care information together for easier follow-up."],
              [HeartHandshake, "Care with continuity", "Follow appointment updates and stay connected with your clinic team."]
            ].map(([Icon,title,description]) => <article key={title} className="cp-feature-card">
              <span className="cp-feature-icon"><Icon className="h-5 w-5"/></span>
              <h3 className="mt-5 text-base font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 cp-muted">{description}</p>
            </article>)}
          </div>
        </section>

        <section className="cp-process-section">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:px-10">
            <div>
              <span className="cp-eyebrow">Getting started</span>
              <h2 className="mt-4 font-serif text-3xl font-bold text-[var(--cp-text)] md:text-4xl">Your next appointment is only a few steps away.</h2>
              <p className="mt-4 text-sm leading-7 cp-muted">Create your patient account, choose a medical specialist, and send an appointment request. Your clinic team will review the request and update its status.</p>
              <Link to="/doctors" className="cp-inline-cta mt-6">Explore our doctors <ArrowRight className="h-4 w-4"/></Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["01","Create your account","Register securely with your contact details."],
                ["02","Choose a specialist","Browse doctors and select the care you need."],
                ["03","Track your request","Follow the status from your patient portal."]
              ].map(([number,title,description]) => <div key={number} className="cp-step-card">
                <span className="text-xs font-extrabold tracking-widest text-[#B17B83]">{number}</span>
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-xs leading-6 cp-muted">{description}</p>
              </div>)}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="cp-home-cta flex flex-col items-start justify-between gap-6 rounded-[28px] p-8 md:flex-row md:items-center md:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#E8C6CE]">CarePlus patient portal</p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-white">Take a more organised approach to your healthcare.</h2>
              <p className="mt-3 text-sm leading-7 text-[#F2DDE2]">Access your appointments and records in one place whenever you need them.</p>
            </div>
            <Link to="/register" className="cp-hero-primary shrink-0">Create Patient Account <ArrowRight className="h-4 w-4"/></Link>
          </div>
        </section>
      </main>
      <Footer/>
    </div>
  );
}

export default Home;

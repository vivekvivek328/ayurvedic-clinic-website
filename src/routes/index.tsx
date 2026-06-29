import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Mail,
  Leaf,
  Sparkles,
  HeartPulse,
  Activity,
  Flame,
  Brain,
  Bone,
  Droplets,
  ShieldCheck,
  Stethoscope,
  Flower2,
  CheckCircle2,
  Star,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import heroImg from "@/assets/ayurveda.jpg";
import doctorImg from "@/assets/doctor.jpg";
import nadiImg from "@/assets/nadi-pariksha.jpg";
import panchakarmaImg from "@/assets/panchakarma.jpg";
import logoIMG from "@/assets/logo.jpg";
import { CLINIC, DEFAULT_WA_MESSAGE, whatsappUrl } from "@/lib/clinic";
import { FloatingActions } from "@/components/site/FloatingActions";

const TITLE = `Ayurvedic Doctor in Wadgaon Sheri, Pune | ${CLINIC.shortName}`;
const DESCRIPTION = `${CLINIC.shortName} — Authentic Ayurveda since ${CLINIC.established} by ${CLINIC.doctor}. Nadi Parikshan, Panchkarma therapy & personalised treatment in Wadgaon Sheri, Pune. Book on WhatsApp.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "Ayurvedic doctor Pune, Panchkarma centre Wadgaon Sheri, Nadi Parikshan Pune, Ayurvedic clinic Pune, Ayurveda for joint pain, Ayurvedic treatment near me",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroImg },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["MedicalClinic", "LocalBusiness"],
          name: CLINIC.name,
          image: heroImg,
          telephone: CLINIC.phoneTel,
          email: CLINIC.email,
          priceRange: "₹₹",
          founder: { "@type": "Physician", name: CLINIC.doctor, medicalSpecialty: "Ayurveda" },
          foundingDate: String(CLINIC.established),
          address: {
            "@type": "PostalAddress",
            streetAddress: `${CLINIC.addressLine1}, ${CLINIC.addressLine2}`,
            addressLocality: "Pune",
            addressRegion: CLINIC.state,
            postalCode: CLINIC.postal,
            addressCountry: "IN",
          },
          openingHours: ["Mo-Sa 10:00-13:30", "Mo-Sa 17:00-21:00"],
          medicalSpecialty: ["Ayurveda", "Panchakarma", "Nadi Pariksha"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: HomePage,
});

// ---------- Data ----------
const FEATURES = [
  { icon: ShieldCheck, title: `Trusted since ${CLINIC.established}`, text: "Over a decade of authentic Ayurvedic practice in Pune." },
  { icon: HeartPulse, title: "Personalised Nadi Parikshan", text: "Ancient pulse diagnosis to read your unique dosha imbalance." },
  { icon: Flower2, title: "Classical Panchkarma", text: "Five-fold detox therapies performed in a calm, hygienic setting." },
  { icon: Leaf, title: "Pure Herbal Medicines", text: "Quality-controlled formulations — no harsh side effects." },
  { icon: Stethoscope, title: "Patient-centred care", text: "One-on-one consultations with the doctor, every visit." },
  { icon: Sparkles, title: "Holistic lifestyle plans", text: "Diet, yoga and routine guidance tailored to your prakriti." },
];

const TREATMENTS = [
  { icon: HeartPulse, name: "Nadi Parikshan", desc: "Pulse-based Ayurvedic diagnosis to identify root-cause imbalances." },
  { icon: Flower2, name: "Panchkarma Therapy", desc: "Vamana, Virechana, Basti, Nasya and Raktamokshana — classical detox." },
  { icon: Bone, name: "Joint & Back Pain", desc: "Kati Basti, Janu Basti, Abhyanga and herbal medicines for lasting relief." },
  { icon: Brain, name: "Stress & Migraine", desc: "Shirodhara, Nasya and Medhya Rasayana for the nervous system." },
  { icon: Flame, name: "Digestive Disorders", desc: "Acidity, gas, IBS, constipation — restore your Agni naturally." },
  { icon: Droplets, name: "Skin & Hair Care", desc: "Psoriasis, eczema, acne, hair fall — treated at the root." },
  { icon: Activity, name: "PCOD & Hormonal Care", desc: "Ayurvedic protocols for menstrual health, fertility and thyroid." },
  { icon: ShieldCheck, name: "Lifestyle Disorders", desc: "Diabetes, obesity, hypertension — diet, herbs & Panchkarma." },
];

const DISEASES = [
  "Joint Pain", "Knee Pain", "Back Pain", "Slip Disc", "Sciatica",
  "Migraine", "Acidity", "Gastritis", "Constipation", "IBS",
  "Diabetes", "Thyroid", "Obesity", "Hair Loss", "Skin Allergy",
  "Eczema", "Psoriasis", "PCOD", "Stress", "Insomnia", "Fatty Liver",
  "Arthritis", "Anxiety", "Infertility",
];

const TESTIMONIALS = [
  {
    name: "Rahul Patil",
    city: "Pune",
    treatment: "Joint Pain",
    rating: 5,
    review:
      "Excellent Ayurvedic treatment. My knee pain improved naturally within a few weeks. Highly recommended.",
  },
  {
    name: "Sneha Joshi",
    city: "Wadgaon Sheri",
    treatment: "Migraine",
    rating: 5,
    review:
      "Dr. Pritesh Shah explained every step clearly. The treatment was personalised and very effective.",
  },
  {
    name: "Amit Kulkarni",
    city: "Pune",
    treatment: "Panchkarma",
    rating: 5,
    review:
      "Very professional Panchkarma therapy with excellent care and hygiene.",
  },
  {
    name: "Priya Shah",
    city: "Kharadi",
    treatment: "PCOD",
    rating: 5,
    review:
      "After months of struggling, Ayurveda finally gave me relief. Thank you Doctor.",
  },
  {
    name: "Nitin Deshmukh",
    city: "Viman Nagar",
    treatment: "Back Pain",
    rating: 5,
    review:
      "Professional consultation and genuine Ayurvedic medicines. My back pain has reduced significantly.",
  },
  {
    name: "Rohit Jadhav",
    city: "Pune",
    treatment: "Hair Fall",
    rating: 5,
    review:
      "The treatment was completely natural and I started seeing results within two months.",
  },
];

const FAQS = [
  { q: "What is Nadi Parikshan and how does it work?", a: "Nadi Parikshan is the ancient Ayurvedic art of pulse diagnosis. The doctor places three fingers on the radial pulse and reads the rhythm, force and quality to identify imbalances in Vata, Pitta and Kapha — often detecting issues before they show in modern reports." },
  { q: "Is Ayurvedic treatment safe alongside my regular medicines?", a: "Yes. Ayurvedic herbs are generally safe with allopathic medicines, but timings are adjusted. Please bring your current prescriptions to your first consultation so Dr. Pritesh can plan accordingly." },
  { q: "How long does a Panchkarma programme take?", a: "A typical Panchkarma programme ranges from 7 to 21 days depending on the condition. Single-day therapies like Shirodhara or Abhyanga are also available." },
  { q: "Do I need to follow a special diet during treatment?", a: "Yes, a simple, warm and easily digestible diet is recommended during Panchkarma. The doctor will share a personalised diet chart based on your prakriti." },
  { q: "How is your clinic different from a spa?", a: "We are a registered Ayurvedic clinic, not a spa. Every therapy is prescribed and supervised by Dr. Pritesh Shah after a detailed consultation and Nadi Parikshan." },
  { q: "Do you treat chronic conditions like arthritis and psoriasis?", a: "Yes. Chronic conditions are our core focus. We use a combination of internal herbal medicines, Panchkarma and lifestyle correction for sustained results." },
  { q: "How do I book an appointment?", a: "The fastest way is to tap the WhatsApp button on this page. You can also call us directly during clinic hours." },
  { q: "Where are you located?", a: `We are at ${CLINIC.addressLine1}, ${CLINIC.addressLine2}, ${CLINIC.city} ${CLINIC.postal}. Use the Get Directions button for Google Maps.` },
];

// ---------- Sections ----------
function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Features />
        <About />
        <Treatments />
        <NadiSection />
        <PanchkarmaSection />
        <Diseases />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

function Header() {
  const links = [
    ["About", "#about"],
    ["Treatments", "#treatments"],
    ["Nadi Parikshan", "#nadi"],
    ["Panchkarma", "#panchkarma"],
    ["Testimonials", "#testimonials"],
    ["FAQ", "#faq"],
    ["Contact", "#contact"],
  ] as const;
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
      
<a href="#top" className="flex items-center gap-3">
  <img
    src={logoIMG}
    alt={CLINIC.name}
    className="h-14 w-14 object-contain shrink-0"/>
  <div className="min-w-0">
    <h1 className="truncate font-display text-lg font-semibold leading-tight text-leaf">
      {CLINIC.shortName}
    </h1> 
    <p className="truncate text-[11px] uppercase tracking-[0.25em] text-muted-foreground">  & Panchkarma Centre </p>
  </div>
</a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-foreground/80 lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-leaf">
              {label}
            </a>
          ))}
        </nav>
        <a
          href={whatsappUrl(DEFAULT_WA_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-leaf px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-leaf/90 lg:inline-flex"
        >
          <MessageCircle className="h-4 w-4" /> Book on WhatsApp
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="bg-cream py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-leaf/20 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-widest text-leaf shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Authentic Ayurveda Since {CLINIC.established}
            </div>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Heal at the Root with{" "}
              <span className="italic text-leaf">
                Classical Ayurveda
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Experience authentic Ayurvedic healing with{" "}
              <strong className="text-foreground">
                Dr. Pritesh Shah
              </strong>
              . We specialize in Nadi Parikshan, Panchkarma therapy,
              chronic disease management, and personalized herbal
              treatments.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href={whatsappUrl(DEFAULT_WA_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-leaf px-7 py-3.5 font-semibold text-primary-foreground shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                <MessageCircle className="h-5 w-5" />
                Book on WhatsApp
              </a>

              <a
                href={`tel:${CLINIC.phoneTel}`}
                className="inline-flex items-center gap-2 rounded-full border border-leaf bg-white px-7 py-3.5 font-semibold text-leaf transition hover:bg-leaf hover:text-white"
              >
                <Phone className="h-5 w-5" />
                Call Now
              </a>

            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t pt-8">

              <div>
                <p className="font-display text-3xl font-bold text-leaf">
                  10+
                </p>
                <p className="text-sm text-muted-foreground">
                  Years Experience
                </p>
              </div>

              <div>
                <p className="font-display text-3xl font-bold text-leaf">
                  5000+
                </p>
                <p className="text-sm text-muted-foreground">
                  Happy Patients
                </p>
              </div>

              <div>
                <p className="font-display text-3xl font-bold text-leaf">
                  4.9★
                </p>
                <p className="text-sm text-muted-foreground">
                  Patient Rating
                </p>
              </div>

            </div>
          </div>

          {/* Right Image */}

          <div className="relative">

            <div className="overflow-hidden rounded-[32px] border border-border bg-white shadow-2xl">

              <img
                src={heroImg}
                alt="Ayurvedic Clinic"
                className="aspect-[4/5] h-full w-full object-cover transition duration-500 hover:scale-105"
              />

            </div>

            {/* Floating Badge */}

            <div className="absolute -bottom-6 left-6 rounded-2xl bg-white px-5 py-4 shadow-xl border border-border">

              <p className="font-semibold text-leaf">
                ✓ Authentic Panchkarma
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                Personalized Ayurvedic Care
              </p>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="py-20 bg-cream/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-border/60 bg-background p-6"
            >
              <Icon className="h-8 w-8 text-leaf" />
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-border/60 bg-cream">
            <img
              src={doctorImg}
              alt={`${CLINIC.doctor} performing Nadi Parikshan`}
              width={1280}
              height={1280}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 hidden rounded-2xl border border-border/60 bg-background p-5 shadow-xl sm:block">
            <p className="font-display text-3xl font-semibold text-leaf"> <span className="mr-1 align-top text-xs uppercase tracking-wider text-muted-foreground"> EST</span> {CLINIC.established}</p>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Trusted Ayurvedic Care</p>
           </div>
           </div>
        <div>
          <SectionHeader eyebrow="About the doctor" title={`Meet ${CLINIC.doctor}`} align="left" />
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            A practising Ayurvedacharya since {CLINIC.established}, Dr. Pritesh Shah founded {CLINIC.shortName} with a single conviction: every patient deserves an unhurried consultation and a treatment plan built around their unique constitution.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Trained in classical Ayurvedic diagnostics, he specialises in <strong className="text-foreground">Nadi Parikshan</strong> — reading the pulse to uncover imbalances long before they surface as disease. His approach blends authentic Panchkarma therapies, quality-controlled herbal medicines and practical diet and lifestyle guidance.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "BAMS, Ayurvedacharya",
              "Panchkarma Specialist",
              "Nadi Parikshan Expert",
              "Diet & Lifestyle Counselling",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Treatments() {
  return (
    <section id="treatments" className="bg-cream/60 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="What we treat" title="Authentic Ayurvedic treatments & therapies" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TREATMENTS.map(({ icon: Icon, name, desc }) => (
            <article key={name} className="group rounded-2xl border border-border/60 bg-background p-6 transition hover:border-leaf/40 hover:shadow-md">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-leaf/10 text-leaf transition group-hover:bg-leaf group-hover:text-primary-foreground">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-semibold">{name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function NadiSection() {
  return (
    <section id="nadi" className="py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-8">
        <div>
          <SectionHeader eyebrow="Our specialty" title="Nadi Parikshan — Ancient pulse diagnosis" align="left" />
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Nadi Parikshan is the cornerstone of Ayurvedic diagnosis. By gently reading three points on your radial pulse, Dr. Pritesh evaluates the state of Vata, Pitta and Kapha — the three doshas — along with the strength of your tissues and organs.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              ["Detects imbalances early", "Often before symptoms appear in modern reports."],
              ["Non-invasive & painless", "No needles, no machines — just expert hands."],
              ["Personalised insight", "Treatment plans built around your prakriti."],
              ["Takes ~15 minutes", "Combined with a detailed history and counselling."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-border/60 bg-cream/50 p-4">
                <p className="text-sm font-semibold text-leaf">{t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <a
            href={whatsappUrl(`Hello Doctor, I'd like to book a Nadi Parikshan consultation.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-leaf px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition hover:bg-leaf/90"
          >
            <MessageCircle className="h-4 w-4" /> Book Nadi Parikshan
          </a>
        </div>
        <div className="overflow-hidden rounded-3xl border border-border/60">
          <img
            src={nadiImg}
            alt="Three-finger Nadi Pariksha pulse reading"
            width={1280}
            height={1280}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function PanchkarmaSection() {
  return (
    <section id="panchkarma" className="relative overflow-hidden bg-leaf py-24 text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-white/10">
          <img
            src={panchakarmaImg}
            alt="Shirodhara Panchakarma therapy"
            width={1280}
            height={1280}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest">
            <Flower2 className="h-3.5 w-3.5" /> Panchkarma — the five purifications
          </span>
          <h2 className="mt-6 font-display text-3xl font-semibold sm:text-4xl">
            Detoxify, restore and rejuvenate — the classical way.
          </h2>
          <p className="mt-5 leading-relaxed text-white/85">
            Our Panchkarma room is designed for authentic Kerala-style therapies: Abhyanga, Shirodhara, Basti, Nasya, Virechana and more — delivered by trained therapists under direct medical supervision.
          </p>
          <ul className="mt-6 grid gap-2 text-sm">
            {["Hygienic, single-patient therapy room", "Warm medicated oils prepared in-house", "Doctor supervision before, during & after", "Personalised diet support during programme"].map((t) => (
              <li key={t} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Diseases() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Diseases we treat" title="Lasting relief through root-cause Ayurveda" />
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {DISEASES.map((d) => (
            <span key={d} className="rounded-full border border-leaf/20 bg-cream/60 px-4 py-2 text-sm text-foreground/80 transition hover:border-leaf/50 hover:bg-cream">
              {d}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-cream py-24"
    >
      <div className="mx-auto max-w-7xl px-4 text-center">

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-leaf">
          Testimonials
        </p>

        <h2 className="mt-3 font-display text-4xl font-semibold">
          Trusted by Hundreds of Happy Patients
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
          Real experiences from patients who chose authentic Ayurveda
          for long-term healing.
        </p>

      </div>

      <div className="mt-14 overflow-hidden">

        <div className="testimonial-track flex gap-6">

          {items.map((item, index) => (

            <div
              key={index}
              className="w-[330px] shrink-0 rounded-3xl bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="mb-5 flex">

                {[...Array(item.rating)].map((_, i) => (

                  <Star
                    key={i}
                    className="mr-1 h-5 w-5 fill-yellow-400 text-yellow-400"
                  />

                ))}

              </div>

              <p className="text-muted-foreground leading-7">
                "{item.review}"
              </p>

              <div className="mt-8 border-t pt-5">

                <h4 className="font-semibold">
                  {item.name}
                </h4>

                <p className="text-sm text-muted-foreground">
                  {item.city}
                </p>

                <span className="mt-2 inline-block rounded-full bg-leaf/10 px-3 py-1 text-xs font-medium text-leaf">
                  {item.treatment}
                </span>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="FAQs" title="Answers to common questions" />
        <div className="mt-10 divide-y divide-border/70 rounded-2xl border border-border/60 bg-background">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium">{f.q}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-leaf transition ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-cream/60 py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeader eyebrow="Visit us" title="Reach the clinic" align="left" />
          <p className="mt-5 text-muted-foreground">
            We're easy to find in Wadgaon Sheri, opposite Sundarabai Marathe School. Walk-ins welcome — appointments preferred.
          </p>
          <ul className="mt-8 space-y-5 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />
              <span>
                {CLINIC.addressLine1},<br />
                {CLINIC.addressLine2},<br />
                {CLINIC.city} – {CLINIC.postal}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />
              <a href={`tel:${CLINIC.phoneTel}`} className="hover:text-leaf">{CLINIC.phone}</a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />
              <a href={`mailto:${CLINIC.email}`} className="hover:text-leaf">{CLINIC.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />
              <span>{CLINIC.hours}</span>
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappUrl(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-leaf px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition hover:bg-leaf/90"
            >
              <MessageCircle className="h-4 w-4" /> Book on WhatsApp
            </a>
            <a
              href={CLINIC.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-leaf/30 bg-background px-6 py-3 text-sm font-semibold text-leaf transition hover:bg-cream"
            >
              <MapPin className="h-4 w-4" /> Open in Maps
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-border/60 bg-background shadow-sm">
          <iframe
            title="Clinic location on Google Maps"
            src={CLINIC.mapsEmbed}
            className="h-full min-h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background py-10 text-sm">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-muted-foreground">
          © {new Date().getFullYear()} {CLINIC.name}. All rights reserved.
        </p>
        <p className="text-muted-foreground">
          {CLINIC.doctor} • BAMS • Reg. Ayurvedic Practitioner
        </p>
      </div>
    </footer>
  );
}

function SectionHeader({ eyebrow, title, align = "center" }: { eyebrow: string; title: string; align?: "center" | "left" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">{title}</h2>
    </div>
  );
}

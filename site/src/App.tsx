import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import BackgroundPaths from "@/components/kokonutui/background-paths";
import SplitText from "@/components/reactbits/SplitText";
import { Icon, type IconName } from "@/components/Icon";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const APP = "app/#today";
const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- smooth scroll + scroll reveals ---------- */

function useLenis() {
  useEffect(() => {
    if (reduceMotion()) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page links glide with Lenis instead of jumping.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.getAttribute("href") === "#") return;
      const target = document.querySelector(a.getAttribute("href")!);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -72 });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}

function useReveals(scope: React.RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      if (reduceMotion()) return;
      // Single items rise and fade in.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 96%", once: true },
        });
      });
      // Groups stagger their children.
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.from(group.children, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: group, start: "top 94%", once: true },
        });
      });
      // The plan timeline draws its line as you scroll through it.
      const line = document.querySelector<HTMLElement>("[data-timeline-line]");
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: line.parentElement, start: "top 70%", end: "bottom 60%", scrub: true },
          }
        );
      }
    },
    { scope }
  );
}

/* ---------- small building blocks ---------- */

function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-xs font-semibold uppercase tracking-[0.18em] text-link", className)}>{children}</p>
  );
}

function SectionTitle({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <div data-reveal className="mx-auto max-w-2xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 font-display text-[clamp(2rem,6vw,3.25rem)] leading-[1.08] font-semibold text-balance">
        {title}
      </h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">{intro}</p>}
    </div>
  );
}

function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-maple px-7 text-[15px] font-semibold text-white shadow-[0_10px_30px_-10px_rgba(210,40,63,0.7)] transition-[background-color,transform] duration-200 hover:bg-maple-dark active:scale-[0.98]"
    >
      {children}
      <Icon name="arrow" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </a>
  );
}

function GhostButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-gold/60 px-7 text-[15px] font-semibold text-gold transition-colors duration-200 hover:bg-gold/10 active:scale-[0.98]"
    >
      {children}
    </a>
  );
}

/* ---------- sections ---------- */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-[max(12px,env(safe-area-inset-top))]">
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border px-3 pl-5 transition-all duration-300",
          scrolled
            ? "border-white/10 bg-midnight/85 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent"
        )}
      >
        <a href="#top" className="flex items-center gap-2.5 text-ivory">
          <span className="grid size-8 place-items-center rounded-lg bg-ivory/10 ring-1 ring-ivory/15">
            <Icon name="book" className="size-4 text-gold" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">Express Prep</span>
        </a>
        <div className="flex items-center gap-1">
          <a href="#plan" className="hidden rounded-full px-4 py-2 text-sm text-ivory/75 transition-colors hover:text-ivory sm:block">
            The plan
          </a>
          <a href="#alerts" className="hidden rounded-full px-4 py-2 text-sm text-ivory/75 transition-colors hover:text-ivory sm:block">
            Seat alerts
          </a>
          <a
            href={APP}
            className="inline-flex min-h-10 items-center rounded-full bg-ivory px-4 text-sm font-semibold text-midnight transition-colors hover:bg-white"
          >
            Open the app
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <BackgroundPaths
      className="min-h-[100svh] bg-midnight text-gold dark:bg-midnight dark:text-gold"
      count={36}
      angle={-10}
      speed={0.6}
    >
      <div id="top" className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-5 pt-28 pb-20 text-center">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-gold uppercase">
          <span className="size-1.5 rounded-full bg-gold" />
          CELPIP · TEF · TCF Canada
        </div>
        <SplitText
          tag="h1"
          text="Your road to Canada, one day at a time."
          className="font-display text-[clamp(2.6rem,9vw,5rem)] leading-[1.04] font-semibold tracking-tight text-ivory text-balance"
          splitType="words"
          effect="rise"
          mask
          delay={70}
          duration={1.1}
          trigger="load"
          accentColor="#C9A24B"
        />
        <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-ivory/70 text-pretty">
          A daily study plan for CELPIP and beginner French, built for Express Entry. Plus free alerts the moment
          CELPIP seats open in Lagos, Abuja, Port Harcourt and Asaba.
        </p>
        <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <PrimaryButton href={APP}>Start studying</PrimaryButton>
          <GhostButton href="#alerts">
            <Icon name="bell" className="size-4" />
            Get seat alerts
          </GhostButton>
        </div>
        <dl className="mt-14 grid w-full max-w-lg grid-cols-3 divide-x divide-ivory/10 rounded-2xl border border-ivory/10 bg-ivory/[0.04] py-4 backdrop-blur-sm">
          {[
            ["45", "minutes a day"],
            ["34", "practice sets"],
            ["4", "cities tracked"],
          ].map(([n, l]) => (
            <div key={l} className="px-2">
              <dt className="sr-only">{l}</dt>
              <dd className="font-display text-2xl font-semibold text-ivory sm:text-3xl">{n}</dd>
              <dd className="mt-1 text-xs text-ivory/55">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </BackgroundPaths>
  );
}

const PROBLEMS: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "calendar",
    title: "Seats disappear in days",
    body: "CELPIP sessions in Nigeria fill up fast, and new dates appear without warning. Checking the website by hand means you often find out too late.",
  },
  {
    icon: "target",
    title: "Every band is worth points",
    body: "Your CELPIP level feeds straight into your Comprehensive Ranking System score. Moving up a level in each skill can change your draw.",
  },
  {
    icon: "globe",
    title: "French adds up to 50 more",
    body: "Reaching NCLC 7 in French, on top of your English, can add up to 50 extra CRS points. That starts with a few words a day, now.",
  },
];

function Problem() {
  return (
    <section className="px-5 py-24 sm:py-32">
      <SectionTitle
        eyebrow="Why it matters"
        title={
          <>
            Seats go fast. <span className="italic text-link">Scores matter more.</span>
          </>
        }
        intro="Express Entry rewards language. Express Prep helps you book the test, pass it well, and start your French early."
      />
      <div data-stagger className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-3">
        {PROBLEMS.map((p) => (
          <article key={p.title} className="rounded-3xl border border-line bg-card p-7">
            <span className="grid size-11 place-items-center rounded-2xl bg-maple/10 text-maple">
              <Icon name={p.icon} className="size-5" />
            </span>
            <h3 className="mt-6 font-display text-xl font-semibold">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const PHASES = [
  {
    tag: "Until your CELPIP date",
    title: "70% English, 30% French",
    body: "About 45 minutes a day. Days alternate between listening and writing, and reading, listening, speaking and vocabulary. French flashcards and a short quiz come every day.",
    mix: [70, 30],
  },
  {
    tag: "The day before, and test day",
    title: "Rest, then perform",
    body: "A light review the evening before, then a calm test-day card: what to bring, when to arrive, and no studying.",
    mix: null,
  },
  {
    tag: "After your test",
    title: "100% French",
    body: "About 48 minutes a day toward TEF or TCF Canada: a unit lesson, flashcards, a quiz, listen-and-repeat speaking and short writing.",
    mix: [0, 100],
  },
];

function Plan() {
  return (
    <section id="plan" className="scroll-mt-20 border-y border-line bg-card/50 px-5 py-24 sm:py-32">
      <SectionTitle
        eyebrow="The plan"
        title="One plan that changes with your test date"
        intro="Enter your CELPIP date once. Every morning, Today shows exactly what to do and how long it will take."
      />
      <ol className="relative mx-auto mt-16 max-w-2xl">
        <span aria-hidden className="absolute top-2 bottom-2 left-[19px] w-px bg-line" />
        <span
          aria-hidden
          data-timeline-line
          className="absolute top-2 bottom-2 left-[19px] w-px origin-top bg-gradient-to-b from-maple via-gold to-french"
        />
        {PHASES.map((p, i) => (
          <li key={p.title} data-reveal className="relative pb-12 pl-16 last:pb-0">
            <span className="absolute top-0 left-0 grid size-10 place-items-center rounded-full border border-line bg-bg font-display text-lg font-semibold">
              {i + 1}
            </span>
            <Eyebrow className="text-muted">{p.tag}</Eyebrow>
            <h3 className="mt-2 font-display text-2xl font-semibold">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
            {p.mix && (
              <div className="mt-5 max-w-sm">
                <div className="flex h-2 overflow-hidden rounded-full bg-line">
                  <span className="bg-maple" style={{ width: `${p.mix[0]}%` }} />
                  <span className="bg-french" style={{ width: `${p.mix[1]}%` }} />
                </div>
                <div className="mt-2 flex justify-between text-xs text-muted">
                  <span>English {p.mix[0]}%</span>
                  <span>French {p.mix[1]}%</span>
                </div>
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

const FEATURES: { icon: IconName; tone: string; title: string; body: string }[] = [
  { icon: "book", tone: "bg-reading", title: "Reading", body: "14 timed sets in the CELPIP style, scored the moment you finish." },
  { icon: "headphones", tone: "bg-listening", title: "Listening", body: "12 sets read aloud by your phone, with answer options that shuffle on every try." },
  { icon: "pen", tone: "bg-writing", title: "Writing", body: "8 email and survey tasks with a timer, a checklist and model structures." },
  { icon: "mic", tone: "bg-speaking", title: "Speaking", body: "All 8 task types with prep and speaking timers. Record yourself and play it back." },
  { icon: "globe", tone: "bg-french", title: "French from zero", body: "12 units of words, grammar and sentences, with spaced-repetition flashcards." },
  { icon: "bell", tone: "bg-maple", title: "Daily study nudges", body: "Duolingo-style 7 PM reminders, 10 PM streak savers, and 1-tap calendar alarms so you never miss a day." },
];

function Features() {
  return (
    <section className="px-5 py-24 sm:py-32">
      <SectionTitle
        eyebrow="Inside the app"
        title={
          <>
            Everything the exam asks of you, <span className="italic text-link">in your pocket</span>
          </>
        }
      />
      <div data-stagger className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <article
            key={f.title}
            className="group rounded-3xl border border-line bg-card p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(11,16,32,0.45)]"
          >
            <span className={cn("grid size-11 place-items-center rounded-2xl text-white", f.tone)}>
              <Icon name={f.icon} className="size-5" />
            </span>
            <h3 className="mt-6 font-display text-xl font-semibold">{f.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{f.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

type Session = { date: string; available: boolean };
type City = { name: string; public_topic: string; open_count: number; sessions: Session[] };
type Status = { checked_at: string; study_topic?: string; cities: Record<string, City> };

const CITY_ORDER = ["lagos", "abuja", "port-harcourt", "asaba"];
const STUDY_TOPIC = "express-prep-study-89e2j";

function shortDate(iso: string) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function CityCard({ city }: { city: City }) {
  const [copied, setCopied] = useState(false);
  const next = city.sessions.find((s) => s.available);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(city.public_topic);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the name is still visible to copy by hand */
    }
  };
  return (
    <article className="flex min-w-0 flex-col rounded-3xl border border-ivory/10 bg-ivory/[0.04] p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-2xl font-semibold text-ivory">{city.name}</h3>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
            city.open_count > 0 ? "bg-emerald-400/15 text-emerald-300" : "bg-ivory/10 text-ivory/60"
          )}
        >
          <span className={cn("size-1.5 rounded-full", city.open_count > 0 ? "bg-emerald-300" : "bg-ivory/50")} />
          {city.open_count > 0 ? `${city.open_count} open` : "Sold out"}
        </span>
      </div>
      <p className="mt-2 text-sm text-ivory/60">
        {next ? `Next open seat: ${shortDate(next.date)}` : "No open seats right now"}
      </p>
      <p className="mt-6 rounded-2xl bg-midnight/60 px-4 py-3 text-center ring-1 ring-ivory/10">
        <span className="sr-only">Channel name: </span>
        <code className="font-mono text-[13px] break-all text-gold select-all">{city.public_topic}</code>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Channel name copied" : `Copy the ${city.name} channel name`}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-ivory/10 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/15"
        >
          <Icon name={copied ? "check" : "copy"} className="size-4" />
          {copied ? "Copied" : "Copy"}
        </button>
        <a
          href={`ntfy://ntfy.sh/${city.public_topic}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-gold text-sm font-semibold text-midnight transition-colors hover:bg-[#d8b25c]"
        >
          <Icon name="bell" className="size-4" />
          Open in ntfy
        </a>
      </div>
    </article>
  );
}

function StudyReminderCard({ topic }: { topic: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(topic);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };
  return (
    <article
      data-reveal
      className="mx-auto mt-6 flex max-w-5xl flex-col gap-5 rounded-3xl border border-gold/25 bg-gold/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7"
    >
      <div className="min-w-0">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold">
          <Icon name="bell" className="size-3.5" />
          Daily study reminders
        </span>
        <h3 className="mt-3 font-display text-2xl font-semibold text-ivory">Protect your study streak</h3>
        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ivory/65">
          Duolingo-style daily nudges at 7 PM and a 10 PM streak-saver reminder (WAT) that open straight to Today —
          or set a custom calendar alarm inside the app.
        </p>
        <p className="mt-3 inline-block rounded-xl bg-midnight/60 px-3.5 py-2 ring-1 ring-ivory/10">
          <code className="font-mono text-[13px] break-all text-gold select-all">{topic}</code>
        </p>
      </div>
      <div className="grid shrink-0 grid-cols-2 gap-2 sm:w-64 sm:grid-cols-1">
        <a
          href={`ntfy://ntfy.sh/${topic}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-gold px-4 text-sm font-semibold text-midnight transition-colors hover:bg-[#d8b25c]"
        >
          <Icon name="bell" className="size-4" />
          Open in ntfy
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-ivory/10 px-4 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/15"
        >
          <Icon name={copied ? "check" : "copy"} className="size-4" />
          {copied ? "Copied" : "Copy channel"}
        </button>
      </div>
    </article>
  );
}

function Alerts() {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => {
    fetch(`status.json?t=${Date.now()}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        setStatus(data);
        requestAnimationFrame(() => ScrollTrigger.refresh());
      })
      .catch(() => setStatus(null));
  }, []);
  const cities = status ? CITY_ORDER.map((k) => status.cities[k]).filter(Boolean) : [];
  const studyTopic = status?.study_topic || STUDY_TOPIC;
  const checked = status
    ? new Date(status.checked_at).toLocaleString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        hour: "numeric",
        minute: "2-digit",
      })
    : null;

  return (
    <section id="alerts" className="scroll-mt-20 bg-midnight px-5 py-24 text-ivory sm:py-32">
      <div data-reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow className="text-gold">Seat alerts</Eyebrow>
        <h2 className="mt-4 font-display text-[clamp(2rem,6vw,3.25rem)] leading-[1.08] font-semibold text-balance">
          Know the moment a seat opens
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ivory/65 text-pretty">
          Every three hours we check celpip.ca for your city. When a full session gets seats back, or new dates are
          released, your phone gets a notification. Nothing else.
        </p>
        {checked && (
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-ivory/55">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Last checked {checked}
          </p>
        )}
      </div>

      {cities.length > 0 && (
        <div data-stagger className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
          {cities.map((c) => (
            <CityCard key={c.public_topic} city={c} />
          ))}
        </div>
      )}

      <StudyReminderCard topic={studyTopic} />

      <div data-reveal className="mx-auto mt-14 max-w-3xl rounded-3xl border border-ivory/10 p-7 sm:p-9">
        <h3 className="font-display text-xl font-semibold">How to subscribe</h3>
        <ol data-stagger className="mt-6 grid gap-6 sm:grid-cols-3">
          {[
            ["Install ntfy", "Free on the Play Store and the App Store."],
            ["Add your city", "Tap +, paste the channel name and leave the server as ntfy.sh."],
            ["Book fast", "Tap the alert, then book on celpip.ca. Always pay on the official site."],
          ].map(([t, b], i) => (
            <li key={t}>
              <span className="font-display text-3xl font-semibold text-gold">0{i + 1}</span>
              <p className="mt-2 font-semibold">{t}</p>
              <p className="mt-1 text-sm leading-relaxed text-ivory/60">{b}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <a className="underline decoration-gold/50 underline-offset-4 hover:text-gold" href="https://play.google.com/store/apps/details?id=io.heckel.ntfy">
            ntfy for Android
          </a>
          <span className="text-ivory/30">·</span>
          <a className="underline decoration-gold/50 underline-offset-4 hover:text-gold" href="https://apps.apple.com/app/ntfy/id1625396347">
            ntfy for iPhone
          </a>
        </div>
      </div>
    </section>
  );
}

function Install() {
  const steps: { icon: IconName; title: string; body: string }[] = [
    { icon: "phone", title: "On iPhone", body: "Open the app in Safari, tap Share, then Add to Home Screen." },
    { icon: "phone", title: "On Android", body: "Open the app in Chrome, tap the ⋮ menu, then Install app." },
    { icon: "calendar", title: "Set your date", body: "Enter your CELPIP date on Today. Your plan builds itself from there." },
  ];
  return (
    <section className="px-5 py-24 sm:py-32">
      <SectionTitle
        eyebrow="Get started"
        title="Install it like an app. No store needed."
        intro="Your progress stays on your own phone. Each person sets their own test date."
      />
      <div data-stagger className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-3">
        {steps.map((s) => (
          <article key={s.title} className="rounded-3xl border border-line bg-card p-7">
            <Icon name={s.icon} className="size-6 text-link" />
            <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="px-5 pb-24">
      <div
        data-reveal
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-midnight px-6 py-16 text-center text-ivory sm:px-16 sm:py-20"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-maple/25 blur-3xl"
        />
        <h2 className="relative font-display text-[clamp(2rem,6vw,3.25rem)] leading-[1.08] font-semibold text-balance">
          Your test date is closer <span className="italic text-gold">than it looks.</span>
        </h2>
        <p className="relative mx-auto mt-5 max-w-lg text-lg text-ivory/65">
          Forty-five minutes today is worth more than three hours the week before.
        </p>
        <div className="relative mt-9 flex justify-center">
          <PrimaryButton href={APP}>Start studying</PrimaryButton>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line px-5 pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-base font-semibold text-fg">Express Prep</p>
        <p className="max-w-xl">
          Free and independent. Not affiliated with Paragon Testing, CELPIP, France Éducation international or
          Immigration, Refugees and Citizenship Canada.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const main = useRef<HTMLElement>(null);
  useLenis();
  useReveals(main);
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ivory focus:px-4 focus:py-2 focus:text-midnight"
      >
        Skip to content
      </a>
      <Nav />
      <main ref={main}>
        <Hero />
        <div id="content">
          <Problem />
          <Plan />
          <Features />
          <Alerts />
          <Install />
          <FinalCta />
        </div>
      </main>
      <Footer />
    </>
  );
}

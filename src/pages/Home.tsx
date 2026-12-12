
import {
  Users,
  Store,
  ArrowRight,
  Download,
  Smartphone,
  Utensils,
  Star,
  Bell,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react'

import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import FeatureCard from '../components/FeatureCard'
import { FEATURES } from '../data/features'

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=in.mealoho.app'

const STEPS = [
  {
    n: '01',
    t: 'Join Your Mess',
    d: 'Connect with your college or hostel mess through MEALOHO.',
  },
  {
    n: '02',
    t: 'Stay Updated',
    d: 'Explore daily menus, announcements and important notifications.',
  },
  {
    n: '03',
    t: 'Share Feedback',
    d: 'Rate your meals and share your experience with your mess.',
  },
]

const BENEFITS = [
  {
    icon: Utensils,
    title: 'Daily Meal Menus',
    description: 'Check your daily breakfast, lunch, snacks and dinner menu.',
  },
  {
    icon: Star,
    title: 'Meal Ratings',
    description: 'Share your experience and rate the food served in your mess.',
  },
  {
    icon: MessageSquare,
    title: 'Student Feedback',
    description: 'Share feedback and help improve the mess experience.',
  },
  {
    icon: Bell,
    title: 'Instant Updates',
    description: 'Stay informed about announcements and menu updates.',
  },
]

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <Hero />

      {/* TWO WAYS TO USE MEALOHO */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">

          <SectionHeading
            title="One Platform. Two Experiences."
            subtitle="MEALOHO connects students and mess management teams through one simple platform."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">

            <div className="rounded-3xl border border-steel bg-paper p-8 transition-shadow hover:shadow-lg">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf/10 text-leaf">
                <Users size={25} />
              </div>

              <h3 className="mt-5 text-2xl font-extrabold text-ink">
                For Students & Residents
              </h3>

              <p className="mt-3 leading-relaxed text-muted">
                Stay connected with your mess. Check daily meal menus,
                rate food, share feedback and receive important
                announcements.
              </p>

              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-bold text-leaf hover:gap-3"
              >
                Download MEALOHO <ArrowRight size={18} />
              </a>
            </div>

            <div className="rounded-3xl border border-steel bg-paper p-8 transition-shadow hover:shadow-lg">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-turmeric/20 text-ink">
                <Store size={25} />
              </div>

              <h3 className="mt-5 text-2xl font-extrabold text-ink">
                For Mess Owners & Managers
              </h3>

              <p className="mt-3 leading-relaxed text-muted">
                Manage your mess communication, publish meal menus,
                share announcements and understand student feedback
                through MEALOHO.
              </p>

              <a
                href="mailto:support@mealoho.in"
                className="mt-6 inline-flex items-center gap-2 font-bold text-leaf hover:gap-3"
              >
                Contact Us <ArrowRight size={18} />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        id="features"
        className="bg-paper px-6 py-20"
      >
        <div className="mx-auto max-w-6xl">

          <SectionHeading
            title="Everything Your Mess Needs"
            subtitle="A smarter way to stay connected with your college and hostel mess."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <FeatureCard
                key={feature.title}
                {...feature}
              />
            ))}
          </div>

        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">

          <SectionHeading
            title="A Better Everyday Mess Experience"
            subtitle="Everything important about your mess, organised in one place."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon

              return (
                <div
                  key={benefit.title}
                  className="rounded-3xl border border-steel bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf/10 text-leaf">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-ink">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {benefit.description}
                  </p>
                </div>
              )
            })}

          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how"
        className="bg-leaf px-6 py-20 text-white"
      >
        <div className="mx-auto max-w-6xl">

          <SectionHeading
            title="How MEALOHO Works"
            subtitle="Get started in three simple steps."
            light
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">

            {STEPS.map((step) => (
              <div
                key={step.n}
                className="rounded-3xl border border-white/10 bg-white/10 p-8"
              >
                <span className="font-display text-5xl font-extrabold text-turmeric">
                  {step.n}
                </span>

                <h3 className="mt-5 text-xl font-bold">
                  {step.t}
                </h3>

                <p className="mt-3 leading-relaxed text-white/80">
                  {step.d}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* DOWNLOAD APP SECTION */}
      <section className="bg-paper px-6 py-20">
        <div className="mx-auto max-w-6xl">

          <div className="overflow-hidden rounded-[2rem] bg-ink px-7 py-14 text-center text-white sm:px-14">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
              <Smartphone size={34} />
            </div>

            <h2 className="mt-7 font-display text-3xl font-extrabold sm:text-5xl">
              Your Mess. Your Experience.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-white/75">
              Make your everyday mess experience simpler with MEALOHO.
              Download the app and stay connected.
            </p>

            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-turmeric px-8 py-4 font-bold text-ink transition hover:scale-105"
            >
              <Download size={20} />
              Download on Google Play
              <ArrowRight size={18} />
            </a>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-white/60">
              <CheckCircle2 size={17} />
              Available on Google Play
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-4xl text-center">

          <h2 className="font-display text-3xl font-extrabold text-ink">
            About MEALOHO
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-muted">
            MEALOHO is a college and hostel mess management platform
            designed to make everyday mess communication simpler.
            From daily menus and meal ratings to feedback and
            announcements, MEALOHO brings important mess information
            together in one platform.
          </p>

        </div>
      </section>

      {/* LEGAL LINKS */}
      <section className="bg-paper px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-6 text-sm font-medium text-muted">

          <Link to="/privacy" className="hover:text-leaf">
            Privacy Policy
          </Link>

          <Link to="/terms" className="hover:text-leaf">
            Terms & Conditions
          </Link>

          <Link to="/delete-account" className="hover:text-leaf">
            Delete Account
          </Link>

        </div>
      </section>
    </>
  )
}

    </>
  )
}


import { Link } from 'react-router-dom'
import {
  Download,
  Utensils,
  Bell,
  Star,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  CalendarDays,
} from 'lucide-react'

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=in.mealoho.app'

function PhonePreview() {
  const meals = [
    { name: 'Breakfast', time: 'Morning', color: '#F2B01E' },
    { name: 'Lunch', time: 'Afternoon', color: '#1F7A4D' },
    { name: 'Snacks', time: 'Evening', color: '#D7263D' },
    { name: 'Dinner', time: 'Night', color: '#0E1B2C' },
  ]

  return (
    <div className="relative mx-auto w-full max-w-lg py-8">

      <div className="absolute inset-10 rounded-full bg-blue-200/40 blur-3xl" />

      <div className="relative mx-auto w-[265px] rounded-[2.8rem] border-[8px] border-[#101D30] bg-white p-3 shadow-2xl">

        <div className="mb-5 flex items-center justify-between px-2">
          <span className="text-xs font-bold text-ink">9:41</span>
          <div className="h-5 w-16 rounded-full bg-ink" />
          <span className="text-xs text-ink">● ●</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted">Welcome to</p>
            <h2 className="text-xl font-extrabold text-ink">
              MEALOHO
            </h2>
          </div>
          <div className="rounded-full bg-paper p-2">
            <Bell size={19} className="text-ink" />
          </div>
        </div>

        <div className="mt-5 rounded-2xl bg-[#176B49] p-4 text-white">
          <p className="text-xs text-white/80">Your mess, simplified</p>
          <h3 className="mt-1 text-lg font-bold">
            Daily Meal Menu
          </h3>
          <div className="mt-3 flex items-center gap-2 text-xs">
            <CalendarDays size={15} />
            Your everyday meal updates
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <h3 className="font-bold text-ink">Today's Meals</h3>
          <Utensils size={18} className="text-leaf" />
        </div>

        <div className="mt-3 space-y-2">
          {meals.map((meal) => (
            <div
              key={meal.name}
              className="flex items-center gap-3 rounded-xl border border-steel p-2.5"
            >
              <div
                className="h-10 w-10 rounded-xl"
                style={{ backgroundColor: meal.color }}
              />
              <div>
                <p className="text-sm font-bold text-ink">
                  {meal.name}
                </p>
                <p className="text-xs text-muted">
                  {meal.time}
                </p>
              </div>
              <CheckCircle2
                size={17}
                className="ml-auto text-leaf"
              />
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl bg-[#F3F6F8] p-3">
          <div className="flex items-center gap-2">
            <Star size={17} className="text-[#F2B01E]" />
            <p className="text-sm font-bold text-ink">
              Rate Your Meal
            </p>
          </div>
          <p className="mt-1 text-xs text-muted">
            Share your food experience.
          </p>
        </div>

        <div className="mt-5 flex justify-around border-t border-steel py-3 text-muted">
          <Utensils size={18} />
          <Star size={18} />
          <MessageSquare size={18} />
          <Bell size={18} />
        </div>
      </div>

      <div className="absolute left-0 top-24 hidden rounded-2xl border border-steel bg-white p-4 shadow-xl sm:block">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={20} className="text-leaf" />
          <div>
            <p className="text-xs font-bold text-ink">
              Daily Menu
            </p>
            <p className="text-[10px] text-muted">
              Stay updated
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-20 right-0 hidden rounded-2xl border border-steel bg-white p-4 shadow-xl sm:block">
        <div className="flex items-center gap-2">
          <Star size={20} className="text-[#F2B01E]" />
          <div>
            <p className="text-xs font-bold text-ink">
              Meal Feedback
            </p>
            <p className="text-[10px] text-muted">
              Your voice matters
            </p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#F7F9FC] px-6 py-12 sm:py-16 lg:py-20">

      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">

        <div className="max-w-xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-leaf/20 bg-white px-4 py-2 text-xs font-bold text-leaf shadow-sm">
            <span className="h-2 w-2 rounded-full bg-leaf" />
            SMART MESS MANAGEMENT PLATFORM
          </div>

          <h1 className="mt-7 text-5xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Your Daily Mess Experience,
            <span className="text-leaf"> Simplified.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-muted sm:text-lg">
            One simple platform to manage your mess, check daily
            meals, share feedback, rate food and stay connected
            with your mess community.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">

            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#176B49] px-6 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#12583D]"
            >
              <Download size={19} />
              Download App
              <ArrowRight size={17} />
            </a>

            <Link
              to="/#features"
              className="inline-flex items-center gap-2 rounded-xl border border-ink/20 bg-white px-6 py-4 font-bold text-ink transition hover:bg-ink hover:text-white"
            >
              Explore Features
              <ArrowRight size={17} />
            </Link>

          </div>

          <div className="mt-7 flex items-center gap-2 text-sm font-medium text-muted">
            <CheckCircle2 size={18} className="text-leaf" />
            Available on Google Play
          </div>

        </div>

        <PhonePreview />

      </div>
    </section>
  )
}

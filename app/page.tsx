import Link from 'next/link'
import ExamplePrintView from '@/components/ExamplePrintView'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/logo.svg" alt="Print Goals" className="w-8 h-8" />
              <span className="text-2xl print-goals-title">Print Goals</span>
            </div>
            <Link 
              href="/auth/signin" 
              className="px-4 py-2 text-sm text-gray-600 hover:text-neutral-800 border border-gray-400 bg-white hover:bg-gray-100"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-6xl print-goals-title mb-6">
            Keep your goals in sight
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Turn your aspirations into something tangible. 
            Organize goals across seven key areas—Spiritual, Family, Physical, Financial, Educational, Career, and Social—then print them out and keep them where you&apos;ll see them every day.
          </p>
          <div className="flex justify-center">
            <Link 
              href="/auth/signin" 
              className="px-8 py-3 border-2 border-neutral-800 bg-neutral-800 text-white hover:bg-neutral-700 font-medium text-lg"
            >
              Start Goal Tracking
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-lg">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-neutral-700">
                <path d="M13.5 3.75H6.75A1.75 1.75 0 0 0 5 5.5v13A1.75 1.75 0 0 0 6.75 20.25h10.5A1.75 1.75 0 0 0 19 18.5V9.25z" />
                <path d="M13.5 3.75v5.5H19M8.5 13h7M8.5 16.5h7" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Beautiful Goal Lists</h3>
            <p className="text-gray-600">
              Create checkbox goals for simple yes/no achievements and progress goals for tracking habits over time.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-lg">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-neutral-700">
                <path d="M7 8V3.75h10V8M7 17H5.75A1.75 1.75 0 0 1 4 15.25v-5.5A1.75 1.75 0 0 1 5.75 8h12.5A1.75 1.75 0 0 1 20 9.75v5.5A1.75 1.75 0 0 1 18.25 17H17" />
                <path d="M7 14.25h10v6H7zM16.5 11.25h.01" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Always Visible</h3>
            <p className="text-gray-600">
              Print and place your goals where you&apos;ll see them daily. On your wall, fridge, or desk—constant gentle reminders.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-lg">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-neutral-700">
                <path d="M4.75 19.25h14.5M6.75 16V11.5M11.75 16V7.75M16.75 16v-6" />
                <path d="m15.25 4.75 1.5 1.5 3-3" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Visual Progress</h3>
            <p className="text-gray-600">
              Watch your progress unfold as you fill in boxes by hand. Satisfying, tangible progress you can see and feel.
            </p>
          </div>
        </div>

        {/* Example */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-semibold mb-4">Your printed goal list</h2>
          <p className="text-gray-600 mb-8">Clean, organized, ready to hang on your wall:</p>
          <div className="flex justify-center px-4">
            <img 
              src="/example.png" 
              alt="Example printed goal list showing various goal types across categories like Spiritual, Family, Physical, Financial, Educational, and Career" 
              className="w-full max-w-[600px] h-auto border border-gray-200 rounded-lg shadow-sm"
            />
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gray-50 rounded-lg p-12">
          <h2 className="text-3xl font-semibold mb-4">Start tracking what matters</h2>
          <p className="text-gray-600 mb-6">
            Transform your dreams into daily visual reminders.
          </p>
          <Link 
            href="/auth/signin" 
            className="inline-block px-8 py-3 border-2 border-neutral-800 bg-neutral-800 text-white hover:bg-neutral-700 font-medium text-lg"
          >
            Get Started Free
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-6xl mx-auto px-8 py-8">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-3 text-gray-600">
              <img src="/logo.svg" alt="Print Goals" className="w-6 h-6" />
              <span className="text-sm">Print Goals - Keep your goals in sight</span>
            </div>
            <div className="flex gap-6 text-sm text-gray-600">
              <Link href="/terms" className="hover:text-neutral-800">
                Terms of Service
              </Link>
              <Link href="/privacy" className="hover:text-neutral-800">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Hidden print view for demo */}
      <ExamplePrintView />
    </div>
  )
}

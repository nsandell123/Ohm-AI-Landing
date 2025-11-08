export default function OhmLanding() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center px-6 py-20 space-y-32">
      {/* Hero Section */}
      <section className="text-center max-w-3xl">
        <h1 className="text-6xl font-semibold mb-6 bg-gradient-to-r from-red-500 to-blue-500 bg-clip-text text-transparent">
          Ohm AI
        </h1>
        <p className="text-xl text-neutral-300 mb-10">
          A grounded, intelligent companion that keeps you in alignment with yourself.
        </p>
        <button className="bg-gradient-to-r from-red-500 to-blue-500 text-white px-8 py-3 rounded-2xl text-lg font-medium shadow-lg hover:opacity-90 transition">
          Join the Waitlist
        </button>
      </section>

      {/* Evolution Path */}
      <section className="max-w-5xl w-full">
        <h2 className="text-3xl font-semibold text-center mb-16">The Evolution of Ohm</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Stage 1 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="bg-neutral-900 p-6 rounded-2xl shadow-inner border border-neutral-800">
              <div className="text-5xl mb-4">🧩</div>
              <h3 className="text-xl font-semibold">Chrome Extension</h3>
              <p className="text-neutral-400 text-sm">
                The starting point. A browser companion that speaks to you when you open distracting sites. Runs locally, privacy-first.
              </p>
            </div>
          </div>

          {/* Stage 2 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="bg-neutral-900 p-6 rounded-2xl shadow-inner border border-neutral-800">
              <div className="text-5xl mb-4">💻</div>
              <h3 className="text-xl font-semibold">Desktop Companion</h3>
              <p className="text-neutral-400 text-sm">
                Expands across your workspace. Observes patterns, speaks softly when you drift, and learns your behavior over time.
              </p>
            </div>
          </div>

          {/* Stage 3 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="bg-neutral-900 p-6 rounded-2xl shadow-inner border border-neutral-800">
              <div className="text-5xl mb-4">🎧</div>
              <h3 className="text-xl font-semibold">Mobile & Ear Companion</h3>
              <p className="text-neutral-400 text-sm">
                A calm voice presence through your earbuds. Listens, reflects, and helps you make better choices in real time.
              </p>
            </div>
          </div>

          {/* Stage 4 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="bg-neutral-900 p-6 rounded-2xl shadow-inner border border-neutral-800">
              <div className="text-5xl mb-4">🪶</div>
              <h3 className="text-xl font-semibold">Ambient Hardware</h3>
              <p className="text-neutral-400 text-sm">
                The future form of Ohm. A small, always-on device that exists near you, grounded and context-aware.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section className="max-w-2xl text-center mt-16">
        <h2 className="text-2xl font-semibold mb-4">Join the Waitlist</h2>
        <p className="text-neutral-400 mb-6">
          Be one of the first to try Ohm AI and help shape the future of mindful technology.
        </p>
        <form className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-700 w-64 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="bg-gradient-to-r from-red-500 to-blue-500 px-6 py-3 rounded-xl font-medium hover:opacity-90 transition">
            Add to Waitlist
          </button>
        </form>
      </section>

      {/* Philosophy Section */}
      <section className="max-w-3xl text-center space-y-6">
        <h2 className="text-3xl font-semibold">Why Ohm Exists</h2>
        <p className="text-neutral-400 text-lg leading-relaxed">
          Most apps hijack attention or enforce control. Ohm helps you stay aware, using AI to strengthen willpower instead of draining it.
          It sits between focus tools, system assistants, and emotional companions. Ohm is built to coach awareness and balance, not measure or block.
        </p>
      </section>

      {/* Footer */}
      <footer className="text-neutral-600 text-sm text-center mt-20">
        <p>© 2025 Ohm AI. Grounded intelligence for self-alignment.</p>
      </footer>
    </div>
  );
}

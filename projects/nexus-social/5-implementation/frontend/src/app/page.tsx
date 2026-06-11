import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 bg-white border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-black text-lg">N</div>
            <span className="text-xl font-black text-blue-600">Nexus Social</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-gray-600 font-medium hover:text-blue-600 px-3 py-1.5 rounded">Log In</Link>
            <Link href="/register" className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition">Sign Up</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="pt-14">
        <div className="max-w-6xl mx-auto px-4 py-20 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <h1 className="text-6xl font-black text-blue-600 leading-tight mb-4">
              Connect.<br />Share.<br />Be Heard.
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-md">
              Nexus Social is the clean, fast, and private way to stay in touch with the people who matter most.
            </p>
            <Link href="/register" className="inline-block bg-blue-600 text-white text-lg font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-md">
              Get Started — It's Free
            </Link>
            <p className="mt-4 text-sm text-gray-400">No ads. No algorithms hiding your friends. Just connection.</p>
          </div>

          {/* Sign-up card */}
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-black text-gray-900 mb-1">Create your account</h2>
            <p className="text-gray-500 mb-5 text-sm">It's quick and easy.</p>
            <div className="flex gap-2 mb-3">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">First name</label>
                <input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" placeholder="First name" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Last name</label>
                <input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" placeholder="Last name" />
              </div>
            </div>
            <div className="mb-3">
              <label className="block text-xs font-semibold text-gray-500 mb-1">Email address</label>
              <input type="email" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" placeholder="Email" />
            </div>
            <div className="mb-4">
              <label className="block text-xs font-semibold text-gray-500 mb-1">Password</label>
              <input type="password" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" placeholder="Password (8+ characters)" />
            </div>
            <Link href="/register" className="block w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg text-center transition">
              Create Account
            </Link>
            <div className="border-t border-gray-100 mt-4 pt-4 text-center text-sm text-gray-500">
              Already have an account? <Link href="/login" className="text-blue-600 font-semibold hover:underline">Log in</Link>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white py-16 px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: '👥', title: 'Real Connections', desc: 'Friend graph, not just followers' },
              { icon: '📸', title: 'Share Moments', desc: 'Posts your friends actually see' },
              { icon: '💬', title: 'Real-Time Chat', desc: 'Instant direct messaging' },
              { icon: '🔒', title: 'Your Privacy', desc: 'You control who sees your content' },
            ].map((f) => (
              <div key={f.title} className="text-center p-5 bg-gray-50 rounded-xl">
                <div className="text-3xl mb-2">{f.icon}</div>
                <div className="font-bold text-gray-900 mb-1">{f.title}</div>
                <div className="text-sm text-gray-500">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

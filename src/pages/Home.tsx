export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                Build Your Crew Fast
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-8">
                Connect with verified contractors and subcontractors. Find work, hire crews, and grow your construction business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-primary-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition">
                  Find Work Now
                </button>
                <button className="bg-primary-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary-400 transition border-2 border-white">
                  Hire a Crew
                </button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full"></div>
                    <div className="flex-1 h-4 bg-white/20 rounded"></div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full"></div>
                    <div className="flex-1 h-4 bg-white/20 rounded"></div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full"></div>
                    <div className="flex-1 h-4 bg-white/20 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 text-center md:text-left">
            <div>
              <div className="text-3xl font-bold text-primary-600">15,000+</div>
              <div className="text-gray-600">Active Contractors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600">4.8★</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600">50,000+</div>
              <div className="text-gray-600">Jobs Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600">98%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Browse by Trade</h2>
            <p className="text-xl text-gray-600">Find specialized crews for every construction need</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Electrical', count: '2,500+ contractors', icon: '⚡' },
              { name: 'Plumbing', count: '1,800+ contractors', icon: '🔧' },
              { name: 'Framing', count: '3,200+ contractors', icon: '🏗️' },
              { name: 'HVAC', count: '1,400+ contractors', icon: '❄️' },
              { name: 'Roofing', count: '2,100+ contractors', icon: '🏠' },
              { name: 'Concrete', count: '1,900+ contractors', icon: '🧱' },
            ].map((category) => (
              <div
                key={category.name}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-primary-500 hover:shadow-lg transition cursor-pointer group"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition">
                  {category.name}
                </h3>
                <p className="text-gray-600">{category.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How CrewUp Works</h2>
            <p className="text-xl text-gray-600">Three simple steps to connect and grow</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Create Your Profile</h3>
              <p className="text-gray-600">
                Set up your contractor or subcontractor profile with your skills, experience, and credentials.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Connect & Apply</h3>
              <p className="text-gray-600">
                Browse opportunities or post jobs. Connect with verified professionals in your area.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Build & Grow</h3>
              <p className="text-gray-600">
                Complete projects, earn ratings, and build lasting relationships with reliable crews.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
            <p className="text-xl text-gray-600">Join thousands of satisfied contractors</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Mike Johnson',
                role: 'General Contractor',
                text: 'CrewUp helped me find reliable electricians for my commercial projects. The quality of contractors is outstanding.',
                rating: 5,
              },
              {
                name: 'Sarah Martinez',
                role: 'Plumbing Contractor',
                text: 'I found consistent work through CrewUp. The platform makes it easy to connect with contractors who need my skills.',
                rating: 5,
              },
              {
                name: 'David Chen',
                role: 'HVAC Specialist',
                text: 'Best platform for construction professionals. Great opportunities and reliable payment terms.',
                rating: 5,
              },
            ].map((testimonial) => (
              <div key={testimonial.name} className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600 text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-700 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Build Your Network?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join CrewUp today and connect with thousands of verified construction professionals.
          </p>
          <button className="bg-white text-primary-700 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition">
            Get Started Free
          </button>
        </div>
      </section>
    </div>
  )
}

export default function FindCrew() {
  const contractors = [
    {
      id: 1,
      name: 'Mike Johnson',
      trade: 'Electrician',
      rating: 4.9,
      reviews: 127,
      location: 'Austin, TX',
      experience: '12 years',
      verified: true,
      availability: 'Available',
      skills: ['Commercial', 'Residential', 'Industrial', 'Licensed'],
      bio: 'Master electrician with over 12 years of experience in commercial and residential projects.',
    },
    {
      id: 2,
      name: 'Sarah Martinez',
      trade: 'Plumber',
      rating: 4.8,
      reviews: 93,
      location: 'Dallas, TX',
      experience: '8 years',
      verified: true,
      availability: 'Available',
      skills: ['New Construction', 'Remodeling', 'Service', 'Licensed'],
      bio: 'Licensed plumber specializing in new construction and commercial service work.',
    },
    {
      id: 3,
      name: 'Carlos Rodriguez',
      trade: 'Framing Contractor',
      rating: 5.0,
      reviews: 156,
      location: 'Houston, TX',
      experience: '15 years',
      verified: true,
      availability: 'Booked until July',
      skills: ['Multi-family', 'Commercial', 'Crew of 8', 'Lead'],
      bio: 'Leading framing crew with proven track record on large-scale commercial projects.',
    },
    {
      id: 4,
      name: 'David Chen',
      trade: 'HVAC Technician',
      rating: 4.7,
      reviews: 84,
      location: 'San Antonio, TX',
      experience: '6 years',
      verified: true,
      availability: 'Available',
      skills: ['Installation', 'Repair', 'EPA Certified', 'Commercial'],
      bio: 'EPA certified HVAC technician with extensive commercial installation experience.',
    },
    {
      id: 5,
      name: 'Tom Williams',
      trade: 'Roofer',
      rating: 4.9,
      reviews: 112,
      location: 'Austin, TX',
      experience: '10 years',
      verified: true,
      availability: 'Available',
      skills: ['Commercial', 'Residential', 'OSHA', 'Crew of 5'],
      bio: 'Professional roofing crew specializing in commercial and residential installations.',
    },
    {
      id: 6,
      name: 'James Brown',
      trade: 'Concrete Specialist',
      rating: 4.8,
      reviews: 76,
      location: 'Fort Worth, TX',
      experience: '9 years',
      verified: true,
      availability: 'Available',
      skills: ['Finishing', 'Stamped', 'Industrial', 'Decorative'],
      bio: 'Skilled concrete finisher with expertise in decorative and industrial applications.',
    },
  ]

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-primary-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Quality Crews</h1>
          <p className="text-xl text-blue-100">Connect with verified, experienced contractors</p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
              <option>All Trades</option>
              <option>Electrician</option>
              <option>Plumber</option>
              <option>Framing</option>
              <option>HVAC</option>
              <option>Roofing</option>
              <option>Concrete</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
              <option>All Locations</option>
              <option>Austin, TX</option>
              <option>Dallas, TX</option>
              <option>Houston, TX</option>
              <option>San Antonio, TX</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
              <option>Availability</option>
              <option>Available Now</option>
              <option>Within 2 Weeks</option>
              <option>Within 1 Month</option>
            </select>
          </div>
        </div>
      </section>

      {/* Contractor Listings */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-gray-600">{contractors.length} contractors available</p>
          </div>

          <div className="space-y-4">
            {contractors.map((contractor) => (
              <div key={contractor.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:border-primary-500 hover:shadow-md transition">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-3xl">
                        {contractor.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-2xl font-bold text-gray-900">{contractor.name}</h3>
                          {contractor.verified && (
                            <span className="text-green-600 text-xl" title="Verified">✓</span>
                          )}
                        </div>
                        <p className="text-lg text-gray-600 mb-2">{contractor.trade}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                      <span className="flex items-center gap-1">
                        <span className="text-yellow-400">★</span>
                        <strong>{contractor.rating}</strong> ({contractor.reviews} reviews)
                      </span>
                      <span>📍 {contractor.location}</span>
                      <span>💼 {contractor.experience}</span>
                      <span className={contractor.availability === 'Available' ? 'text-green-600 font-medium' : 'text-orange-600 font-medium'}>
                        {contractor.availability}
                      </span>
                    </div>

                    <p className="text-gray-700 mb-4">{contractor.bio}</p>

                    <div className="flex flex-wrap gap-2">
                      {contractor.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex-shrink-0 flex flex-col gap-2">
                    <button className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition">
                      Contact
                    </button>
                    <button className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:border-primary-500 hover:text-primary-600 transition">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

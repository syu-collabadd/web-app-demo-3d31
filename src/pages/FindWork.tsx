export default function FindWork() {
  const jobs = [
    {
      id: 1,
      title: 'Licensed Electrician Needed',
      company: 'BuildRight Construction',
      location: 'Austin, TX',
      type: 'Full-time',
      rate: '$45-65/hr',
      posted: '2 days ago',
      description: 'Seeking experienced electrician for commercial project. Must have valid license and 5+ years experience.',
      tags: ['Electrical', 'Commercial', 'Licensed'],
    },
    {
      id: 2,
      title: 'Plumbing Crew for Residential',
      company: 'HomeWorks Inc',
      location: 'Dallas, TX',
      type: 'Contract',
      rate: '$50-70/hr',
      posted: '1 day ago',
      description: 'Need 3-person plumbing crew for new residential development. 6-month project.',
      tags: ['Plumbing', 'Residential', 'Crew'],
    },
    {
      id: 3,
      title: 'Framing Subcontractor',
      company: 'Apex Builders',
      location: 'Houston, TX',
      type: 'Contract',
      rate: '$40-55/hr',
      posted: '3 days ago',
      description: 'Multi-family housing project needs experienced framing crew. Start immediately.',
      tags: ['Framing', 'Multi-family', 'Immediate'],
    },
    {
      id: 4,
      title: 'HVAC Technician',
      company: 'Climate Control Pro',
      location: 'San Antonio, TX',
      type: 'Full-time',
      rate: '$35-50/hr',
      posted: '4 days ago',
      description: 'Join our team for commercial HVAC installations. EPA certification required.',
      tags: ['HVAC', 'Commercial', 'Certified'],
    },
    {
      id: 5,
      title: 'Roofing Crew Lead',
      company: 'Summit Roofing',
      location: 'Austin, TX',
      type: 'Full-time',
      rate: '$55-75/hr',
      posted: '5 days ago',
      description: 'Lead roofing crew for commercial and residential projects. Must have OSHA certification.',
      tags: ['Roofing', 'Lead', 'OSHA'],
    },
    {
      id: 6,
      title: 'Concrete Finisher',
      company: 'Solid Foundation LLC',
      location: 'Fort Worth, TX',
      type: 'Contract',
      rate: '$30-45/hr',
      posted: '1 week ago',
      description: 'Looking for skilled concrete finisher for industrial project. 3+ years experience.',
      tags: ['Concrete', 'Industrial', 'Finisher'],
    },
  ]

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-primary-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Next Job</h1>
          <p className="text-xl text-blue-100">Browse opportunities from verified contractors</p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
              <option>All Trades</option>
              <option>Electrical</option>
              <option>Plumbing</option>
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
              <option>Job Type</option>
              <option>Full-time</option>
              <option>Contract</option>
              <option>Part-time</option>
            </select>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-gray-600">{jobs.length} opportunities available</p>
          </div>

          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:border-primary-500 hover:shadow-md transition">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-primary-700 font-bold text-xl">
                          {job.company.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{job.title}</h3>
                        <p className="text-gray-600 mb-3">{job.company}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                          <span>📍 {job.location}</span>
                          <span>💼 {job.type}</span>
                          <span>💰 {job.rate}</span>
                          <span>🕒 {job.posted}</span>
                        </div>
                        <p className="text-gray-700 mb-4">{job.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {job.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="lg:ml-4 flex-shrink-0">
                    <button className="w-full lg:w-auto bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition">
                      Apply Now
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

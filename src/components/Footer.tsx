import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">CrewUp</h3>
            <p className="text-sm">
              Connecting contractors with subcontractors to build reliable business relationships.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">For Contractors</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/find-crew" className="hover:text-white">Find Crew</Link></li>
              <li><a href="#" className="hover:text-white">Post a Job</a></li>
              <li><a href="#" className="hover:text-white">Manage Projects</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">For Subcontractors</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/find-work" className="hover:text-white">Find Work</Link></li>
              <li><a href="#" className="hover:text-white">Create Profile</a></li>
              <li><a href="#" className="hover:text-white">Browse Opportunities</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; 2026 CrewUp. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

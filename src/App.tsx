import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import FindWork from './pages/FindWork'
import FindCrew from './pages/FindCrew'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {
  return (
    <Router basename="/web-app-demo-3d31">
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/find-work" element={<FindWork />} />
            <Route path="/find-crew" element={<FindCrew />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

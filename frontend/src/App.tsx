import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import History from './pages/History'
import Significance from './pages/Significance'
import Traditions from './pages/Traditions'
import Events from './pages/Events'

function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
                <Navbar />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/history" element={<History />} />
                        <Route path="/significance" element={<Significance />} />
                        <Route path="/traditions" element={<Traditions />} />
                        <Route path="/events" element={<Events />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    )
}

export default App


import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import About from "./pages/About"
import Plans from "./pages/Plans"
import Trainers from "./pages/Trainers"
import BMICalculator from "./pages/BMICalculator"
import Transformations from "./pages/Transformations"
import Testimonials from "./pages/Testimonials"
import Contact from "./pages/Contact"

function App() {
  return (
    <div className="bg-black">
      <Navbar />

      <Home />
      <About />
      <Plans />
      <Trainers />
      <BMICalculator />
      <Transformations />
      <Testimonials />
      <Contact />

      <Footer />
    </div>
  )
}

export default App
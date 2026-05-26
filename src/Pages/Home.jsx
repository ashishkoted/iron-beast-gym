import { motion } from "framer-motion"
import heroImage from "../assets/gym-hero.png"

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen bg-black text-white flex items-center px-6 pt-24 relative overflow-hidden"
    >
      <div className="absolute w-96 h-96 bg-red-500/20 rounded-full blur-3xl top-20 right-20"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-red-500 font-bold mb-4">
            BEST FITNESS CLUB
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            BUILD YOUR
            <span className="text-red-500"> STRONG BODY</span>
          </h1>

          <p className="text-gray-400 text-lg mb-8 max-w-xl">
            Join Iron Beast Gym and transform your body with expert trainers,
            modern equipment and powerful workout programs.
          </p>

          <div className="flex gap-4">
            <a
              href="#plans"
              className="bg-red-500 hover:bg-red-600 px-8 py-4 rounded-xl font-bold"
            >
              View Plans
            </a>

            <a
              href="#contact"
              className="border border-red-500 hover:bg-red-500 px-8 py-4 rounded-xl font-bold"
            >
              Contact Us
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="hidden md:flex justify-center"
        >
          <img
  src={heroImage}
  alt="Gym Hero"
  className="w-full max-w-lg rounded-3xl shadow-2xl border border-red-500"
/>
        </motion.div>

      </div>
    </section>
  )
}

export default Home
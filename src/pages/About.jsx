import { motion } from "framer-motion"
import { FaHeartbeat, FaUsers, FaDumbbell } from "react-icons/fa"

function About() {
  const items = [
    {
      icon: <FaDumbbell />,
      title: "Modern Equipment",
      desc: "High-quality machines and free weights for complete body training."
    },
    {
      icon: <FaUsers />,
      title: "Expert Trainers",
      desc: "Certified trainers to guide your fitness journey safely."
    },
    {
      icon: <FaHeartbeat />,
      title: "Fitness Programs",
      desc: "Personalized workout plans for weight loss, strength and muscle gain."
    }
  ]

  return (
    <section id="about" className="bg-[#080808] text-white px-6 py-24">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-black text-center mb-16">
          WHY CHOOSE <span className="text-red-500">IRON BEAST?</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:border-red-500 transition"
            >
              <div className="text-5xl text-red-500 mb-6 flex justify-center">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default About
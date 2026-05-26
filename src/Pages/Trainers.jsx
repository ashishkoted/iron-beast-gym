import { motion } from "framer-motion"
import trainer1 from "../assets/trainers/trainer1.jpg"
import trainer2 from "../assets/trainers/trainer2.jpg"
import trainer3 from "../assets/trainers/trainer3.jpg"

function Trainers() {
   const trainers = [
  {
    name: "Rahul Singh",
    role: "Strength Coach",
    image: trainer1
  },

  {
    name: "Amit Sharma",
    role: "Fitness Trainer",
    image: trainer2
  },

  {
    name: "Priya Verma",
    role: "Yoga Trainer",
    image: trainer3
  }
]

  return (
    <section id="trainers" className="bg-[#080808] text-white px-6 py-24">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-black text-center mb-16">
          EXPERT <span className="text-red-500">TRAINERS</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center hover:border-red-500 transition"
            >
              <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-red-500 mb-6">
  <img
    src={trainer.image}
    alt={trainer.name}
    className="w-full h-full object-cover"
  />
</div>

              <h3 className="text-2xl font-bold mb-2">
                {trainer.name}
              </h3>

              <p className="text-red-500 font-semibold">
                {trainer.role}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Trainers
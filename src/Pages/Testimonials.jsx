import { motion } from "framer-motion"

function Testimonials() {
  const reviews = [
    {
      name: "Rohit Meena",
      text: "Iron Beast Gym ne meri fitness journey completely change kar di. Trainers bahut supportive hain.",
      rating: 5
    },
    {
      name: "Ankit Sharma",
      text: "Best equipment, best environment and best workout plans. Highly recommended.",
      rating: 5
    },
    {
      name: "Neha Jain",
      text: "Weight loss ke liye perfect gym. Diet guidance aur training dono excellent hain.",
      rating: 5
    }
  ]

  return (
    <section className="bg-black text-white px-6 py-24">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-black text-center mb-16">
          CLIENT <span className="text-red-500">REVIEWS</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-red-500 transition"
            >
              <p className="text-yellow-400 text-xl mb-5">
                {"⭐".repeat(review.rating)}
              </p>

              <p className="text-gray-400 leading-7 mb-6">
                “{review.text}”
              </p>

              <h3 className="text-xl font-bold">
                {review.name}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Testimonials
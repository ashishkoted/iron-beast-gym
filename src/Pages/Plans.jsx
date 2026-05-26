import { motion } from "framer-motion"

function Plans() {

  const plans = [
    {
      name: "Basic",
      price: "₹999",
      features: [
        "Gym Access",
        "Cardio Area",
        "Locker Facility"
      ]
    },

    {
      name: "Standard",
      price: "₹1999",
      features: [
        "All Basic Features",
        "Personal Trainer",
        "Diet Plan"
      ]
    },

    {
      name: "Premium",
      price: "₹2999",
      features: [
        "All Standard Features",
        "Advanced Workout Plan",
        "24/7 Support"
      ]
    }
  ]

  return (
    <section
      id="plans"
      className="bg-black text-white px-6 py-24"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-black text-center mb-16">
          MEMBERSHIP <span className="text-red-500">PLANS</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`rounded-3xl p-8 border ${
                index === 1
                  ? "bg-red-500 text-white border-red-500"
                  : "bg-white/5 border-white/10"
              }`}
            >

              <h3 className="text-3xl font-bold mb-4">
                {plan.name}
              </h3>

              <h4 className="text-5xl font-black mb-8">
                {plan.price}
              </h4>

              <div className="space-y-4 mb-10">
                {plan.features.map((item, i) => (
                  <p key={i}>
                    ✔ {item}
                  </p>
                ))}
              </div>

              <button
                className={`w-full py-4 rounded-xl font-bold ${
                  index === 1
                    ? "bg-black text-white"
                    : "bg-red-500 hover:bg-red-600"
                }`}
              >
                Join Now
              </button>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Plans
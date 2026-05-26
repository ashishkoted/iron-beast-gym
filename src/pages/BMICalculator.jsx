import { useState } from "react"
import { motion } from "framer-motion"

function BMICalculator() {
  const [height, setHeight] = useState("")
  const [weight, setWeight] = useState("")
  const [bmi, setBmi] = useState(null)
  const [status, setStatus] = useState("")

  const calculateBMI = () => {
    if (!height || !weight) {
      alert("Please enter height and weight")
      return
    }

    const heightInMeter = height / 100
    const result = (weight / (heightInMeter * heightInMeter)).toFixed(1)

    setBmi(result)

    if (result < 18.5) {
      setStatus("Underweight")
    } else if (result < 25) {
      setStatus("Normal Weight")
    } else if (result < 30) {
      setStatus("Overweight")
    } else {
      setStatus("Obese")
    }
  }

  return (
    <section className="bg-black text-white px-6 py-24">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-black text-center mb-16">
          BMI <span className="text-red-500">CALCULATOR</span>
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8"
        >
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <input
              type="number"
              placeholder="Height in CM"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="bg-black/50 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-red-500"
            />

            <input
              type="number"
              placeholder="Weight in KG"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="bg-black/50 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-red-500"
            />
          </div>

          <button
            onClick={calculateBMI}
            className="bg-red-500 hover:bg-red-600 px-8 py-4 rounded-xl font-bold"
          >
            Calculate BMI
          </button>

          {bmi && (
            <div className="mt-8 bg-red-500/20 border border-red-500 rounded-2xl p-6">
              <h3 className="text-3xl font-bold mb-2">
                Your BMI: {bmi}
              </h3>

              <p className="text-xl">
                Status: {status}
              </p>
            </div>
          )}
        </motion.div>

      </div>
    </section>
  )
}

export default BMICalculator
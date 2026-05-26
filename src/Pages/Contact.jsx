import { motion } from "framer-motion"
import { FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa"

function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#080808] text-white px-6 py-24"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-black text-center mb-16">
          CONTACT <span className="text-red-500">US</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h3 className="text-3xl font-bold mb-6">
              Start Your Fitness Journey Today
            </h3>

            <p className="text-gray-400 leading-8 mb-8">
              Join Iron Beast Gym and transform your body with professional trainers and modern equipment.
            </p>

            <div className="space-y-5">

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-red-500 text-2xl" />
                <p>+91 9023603169</p>
              </div>

              <div className="flex items-center gap-4">
                <FaWhatsapp className="text-green-500 text-2xl" />
                <p>WhatsApp Support Available</p>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-red-500 text-2xl" />
                <p>Pratapgarh, Rajasthan</p>
              </div>

            </div>

            <a
              href="https://wa.me/919023603169"
              target="_blank"
              className="inline-block mt-8 bg-green-500 hover:bg-green-600 px-8 py-4 rounded-xl font-bold"
            >
              Chat on WhatsApp
            </a>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8"
          >

            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 mb-5 outline-none focus:border-red-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 mb-5 outline-none focus:border-red-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 mb-5 outline-none focus:border-red-500"
            ></textarea>

            <button
              className="w-full bg-red-500 hover:bg-red-600 py-4 rounded-xl font-bold"
            >
              Send Message
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  )
}

export default Contact
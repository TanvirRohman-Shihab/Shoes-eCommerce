import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "emailjs-com";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef();
  const formRef = useRef();
  const cardsRef = useRef([]);

  useEffect(() => {
    // Title Animation
    gsap.from(".contact-title", {
      y: 60,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    });

    // Cards Animation
    cardsRef.current.forEach((card, i) => {
      gsap.from(card, {
        y: 80,
        opacity: 0,
        duration: 1,
        delay: i * 0.2,
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
        },
      });
    });

    // Form Animation
    gsap.from(formRef.current, {
      y: 80,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: formRef.current,
        start: "top 85%",
      },
    });
  }, []);

  // Email Send Function
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_9vd4jpf",
      "template_snoroml",
      e.target,
      "hNHpO5d4Sk0lpPeBL"
    )
    .then(() => {
      alert("Message Sent Successfully 🚀");
      e.target.reset();
    })
    .catch(() => {
      alert("Failed to send ❌");
    });
  };

  return (
    <section ref={sectionRef} className="bg-gray-50 py-20 px-6 mt-20">

      <div className="max-w-6xl mx-auto">

        <h2 className="contact-title text-4xl font-bold text-center mb-6">
          Get in Touch
        </h2>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">

          {["Our Store", "Email Us", "Call Us"].map((item, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300 text-center"
            >
              <h3 className="text-xl font-semibold mb-3">{item}</h3>
              <p className="text-gray-500">
                {i === 0 && "123 Fashion Avenue, NY"}
                {i === 1 && "tanvir833433@gmail.com"}
                {i === 2 && "+8801926750987"}
              </p>
            </div>
          ))}

        </div>

        {/* Contact Form */}
        <div
          ref={formRef}
          className="bg-white p-10 rounded-2xl shadow-lg max-w-3xl mx-auto"
        >
          <h3 className="text-2xl font-semibold mb-6 text-center">
            Send us a Message
          </h3>

          <form onSubmit={sendEmail} className="space-y-4">

            <input
              type="text"
              name="first_name"
              placeholder="First Name"
              required
              className="w-full border p-3 rounded-lg"
            />

            <input
              type="text"
              name="last_name"
              placeholder="Last Name"
              required
              className="w-full border p-3 rounded-lg"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              className="w-full border p-3 rounded-lg"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full border p-3 rounded-lg"
            />

            <textarea
              name="message"
              placeholder="Your message..."
              rows="5"
              required
              className="w-full border p-3 rounded-lg"
            />

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
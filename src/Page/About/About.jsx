import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef();
  const titleRef = useRef();
  const textRef = useRef();
  const imageRef = useRef();
  const statsRef = useRef([]);

  useEffect(() => {
    const el = sectionRef.current;

    // Title Animation
    gsap.from(titleRef.current, {
      y: 80,
      opacity: 0,
      duration: 1,
      ease: "power4.out",
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
      },
    });

    // Paragraph Animation
    gsap.from(textRef.current, {
      y: 40,
      opacity: 0,
      duration: 1,
      delay: 0.3,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
      },
    });

    // Image Animation
    gsap.from(imageRef.current, {
      x: 150,
      opacity: 0,
      scale: 0.9,
      duration: 1.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
      },
    });

    // Counter Animation
    statsRef.current.forEach((stat,) => {
      gsap.from(stat, {
        innerText: 0,
        duration: 2,
        snap: { innerText: 1 },
        ease: "power1.out",
        scrollTrigger: {
          trigger: stat,
          start: "top 90%",
        },
      });
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-gray-50 py-24 overflow-hidden mt-20"
    >
      {/* Big Background Text */}
      <h1 className="absolute top-10 lg:left-80 lg:text-[120px]  text-[90px] font-bold text-gray-200 opacity-40 select-none">
        HISTORY
      </h1>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div>
          <p className="text-blue-600 font-semibold tracking-wider mb-4">
            OUR HISTORY
          </p>

          <h2
            ref={titleRef}
            className="text-5xl font-bold text-gray-900 leading-tight mb-6"
          >
            Creative and <br /> renovate fashion trends
          </h2>

          <p
            ref={textRef}
            className="text-gray-600 text-lg leading-relaxed mb-10"
          >
            Collaboratively administrate empowered markets via plug-and-play
            maintain networks. Dynamically usable procrastinate B2B users after
            installed base benefits. Dramatically visualize customer directed
            convergence without revolutionary ROI.
          </p>

          {/* STATS */}
          <div className="flex gap-16">

            <div>
              <h3
                ref={(el) => (statsRef.current[0] = el)}
                className="text-4xl font-bold text-red-500"
              >
                12
              </h3>
              <p className="text-gray-500">Years Experience</p>
            </div>

            <div>
              <h3
                ref={(el) => (statsRef.current[1] = el)}
                className="text-4xl font-bold text-red-500"
              >
                20
              </h3>
              <p className="text-gray-500">Happy Customers</p>
            </div>

            <div>
              <h3
                ref={(el) => (statsRef.current[2] = el)}
                className="text-4xl font-bold text-[#9F2B68]"
              >
                100
              </h3>
              <p className="text-gray-500">Clients Satisfaction</p>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div
          ref={imageRef}
          className="rounded-2xl overflow-hidden shadow-xl"
        >
          <img
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da"
            alt="shopping"
            className="w-full h-[500px] object-cover"
          />
        </div>

      </div>
    </section>
  );
};

export default About;
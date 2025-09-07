import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Homepage = () => {
  const [plan, setPlan] = useState("annually");

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-60 -left-0 w-96 h-96 bg-gradient-to-br rounded-b-4xl from-sky-400 to-sky-500 rotate-45 opacity-90" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[300px] ">
          <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-purple-500 via-blue-500 to-sky-400 rounded-tl-[120px] opacity-90" />
          <div className="absolute top-10 right-20 w-12 h-12 bg-blue-400 rounded-full" />
          <div className="absolute top-24 right-32 w-8 h-8 bg-purple-400 rounded-full" />
        </div>
      </div>

      <section
        id="hero"
        className=" mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[60vh]"
        data-aos="fade-up"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 text-center mb-4">
          Welcome to ERP App
        </h1>
        <p className="text-lg md:text-xl text-gray-600 text-center max-w-2xl mb-8">
          Manage your business efficiently with our modern ERP solution. Simple,
          powerful, and free for everyone!
        </p>
        <a
          href="#pricing"
          className="bg-indigo-600 text-white px-6 py-3 rounded-full shadow hover:bg-indigo-700 transition"
        >
          See Pricing
        </a>
      </section>

      <section id="about" className=" mx-auto px-4 py-12" data-aos="fade-up">
        <div className="grid grid-cols-2 text-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              About Us
            </h2>
            <img src="charts.png" className="w-72 text-center mx-auto" />
            <p className="text-base md:text-lg text-gray-600">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ducimus
              soluta, expedita animi, perferendis totam id doloribus facere
              temporibus debitis fugiat hic, dignissimos placeat voluptatibus
              similique illo perspiciatis pariatur neque quae nemo quod omnis
              iusto. Odio, quidem, nemo aliquid officiis labore nihil obcaecati
              laborum amet quo temporibus voluptatum earum quibusdam libero.
            </p>
          </div>
          <div></div>
        </div>
      </section>

      <section id="pricing" className=" mx-auto px-4 py-12" data-aos="fade-up">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="lg:w-1/2 w-full mb-8 lg:mb-0">
            <p className="text-base leading-4 text-gray-600">
              Choose your plan
            </p>
            <h2 className="md:text-4xl text-2xl font-bold leading-10 mt-3 text-gray-800">
              Our Pricing Plan
            </h2>
            <p className="text-base leading-5 mt-5 text-gray-600">
              We’re working on a suite of tools to make managing complex systems
              easier, for everyone for free. We can’t wait to hear what you
              think!
            </p>
            <div className="w-56 mt-8">
              <div className="bg-gray-100 shadow flex items-center rounded-full">
                <button
                  className={`py-3 px-6 rounded-full focus:outline-none ${
                    plan === "monthly"
                      ? "bg-indigo-700 text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                  onClick={() => setPlan("monthly")}
                >
                  Monthly
                </button>
                <button
                  className={`py-3 px-6 rounded-full focus:outline-none ${
                    plan === "annually"
                      ? "bg-indigo-700 text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                  onClick={() => setPlan("annually")}
                >
                  Annually
                </button>
              </div>
            </div>
          </div>
          <div className="xl:w-1/2 lg:w-7/12 w-full grid md:grid-cols-2 gap-6">
            <div
              className="bg-white shadow rounded-lg p-8"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Basic
              </h3>
              <p className="text-2xl font-bold text-indigo-700 mb-2">FREE</p>
              <p className="text-base text-gray-600">
                Full access to all features and no credit card required
              </p>
            </div>
            <div
              className="bg-white shadow rounded-lg p-8"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Business
              </h3>
              <p className="text-2xl font-bold text-indigo-700 mb-2">
                {plan === "monthly" ? "Rp 99.000" : "Rp 990.000"}
                <span className="font-normal text-base">/mo</span>
              </p>
              <p className="text-base text-gray-600">
                Unlimited product features and dedicated support channels
              </p>
            </div>
            <div
              className="bg-white shadow rounded-lg p-8 md:col-span-2"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Entrepreneur
              </h3>
              <p className="text-2xl font-bold text-indigo-700 mb-2">
                {plan === "monthly" ? "Rp 299.000" : "Rp 2.990.000"}
                <span className="font-normal text-base">/mo</span>
              </p>
              <p className="text-base text-gray-600">
                Unlimited product features and dedicated support channels
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className=" mx-auto text-center px-4 py-12"
        data-aos="fade-up"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
          Contact Us
        </h2>
        <form className="max-w-xl mx-auto bg-white shadow rounded-lg p-8 flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
          <input
            placeholder="Your Email"
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </>
  );
};

export default Homepage;

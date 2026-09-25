import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiMail, FiSend, FiUser, FiBriefcase, FiMessageSquare } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { serviceId, templateId, publicKey } from "../config";

const Contact = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    if (isSending) return;

    try {
      setIsSending(true);

      await emailjs.sendForm(
        serviceId,
        templateId,
        form.current,
        publicKey
      );

      form.current.reset();

      toast.success("Message sent successfully!", {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
      });
    } catch (error) {
      console.error("Error sending message:", error);

      toast.error("Failed to send message. Please try again.", {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-[8vw] md:px-[7vw] lg:px-[16vw] overflow-hidden"
    >
      <ToastContainer />

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[500px] bg-[#8245ec]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative max-w-3xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[#8245ec] uppercase tracking-[0.25em] text-sm font-semibold mb-3">
            Get In Touch
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            CONTACT
          </h2>

          <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-4 rounded-full" />

          <p className="text-gray-400 mt-5 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Interested in discussing a software engineering opportunity,
            project or collaboration? Feel free to send me a message.
          </p>
        </div>

        {/* SINGLE CONTACT BOX */}
        <div className="relative bg-[#0d0b1d]/95 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-9 shadow-[0_0_40px_rgba(130,69,236,0.14)] overflow-hidden">
          
          {/* Small glow */}
          <div className="absolute top-[-100px] right-[-100px] w-72 h-72 bg-[#8245ec]/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative">
            {/* Top Info */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 pb-7 border-b border-white/10">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Send me a message
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  I&apos;ll respond to relevant opportunities and enquiries as soon as possible.
                </p>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-3">
                <a
                  href="mailto:ksayan78619@gmail.com"
                  className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 bg-[#131025] text-gray-400 hover:text-white hover:border-[#8245ec]/60 transition-all"
                  aria-label="Email"
                >
                  <FiMail size={18} />
                </a>

                <a
                  href="https://github.com/sayankhan313"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 bg-[#131025] text-gray-400 hover:text-white hover:border-[#8245ec]/60 transition-all"
                  aria-label="GitHub"
                >
                  <FaGithub size={18} />
                </a>

                <a
                  href="https://www.linkedin.com/in/sayan-khan-1840b8316/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 bg-[#131025] text-gray-400 hover:text-white hover:border-[#8245ec]/60 transition-all"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={18} />
                </a>
              </div>
            </div>

            {/* Form */}
            <form
              ref={form}
              onSubmit={sendEmail}
              className="mt-7 flex flex-col gap-5"
            >
              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm text-gray-300 mb-2"
                  >
                    Name
                  </label>

                  <div className="relative">
                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />

                    <input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="Your name"
                      required
                      className="w-full bg-[#131025] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-gray-600 outline-none focus:border-[#8245ec] focus:ring-2 focus:ring-[#8245ec]/10 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="user_email"
                    className="block text-sm text-gray-300 mb-2"
                  >
                    Email
                  </label>

                  <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />

                    <input
                      id="user_email"
                      type="email"
                      name="user_email"
                      placeholder="your@email.com"
                      required
                      className="w-full bg-[#131025] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-gray-600 outline-none focus:border-[#8245ec] focus:ring-2 focus:ring-[#8245ec]/10 transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Subject
                </label>

                <div className="relative">
                  <FiBriefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />

                  <input
                    id="title"
                    type="text"
                    name="title"
                    placeholder="Job opportunity, project or enquiry"
                    required
                    className="w-full bg-[#131025] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-gray-600 outline-none focus:border-[#8245ec] focus:ring-2 focus:ring-[#8245ec]/10 transition-all"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Message
                </label>

                <div className="relative">
                  <FiMessageSquare className="absolute left-4 top-4 text-gray-600" />

                  <textarea
                    id="message"
                    name="message"
                    placeholder="Write your message here..."
                    rows="6"
                    required
                    className="w-full bg-[#131025] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-gray-600 outline-none resize-none focus:border-[#8245ec] focus:ring-2 focus:ring-[#8245ec]/10 transition-all"
                  />
                </div>
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={isSending}
                className={`group w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white transition-all duration-300 ${
                  isSending
                    ? "bg-[#8245ec]/50 cursor-not-allowed"
                    : "bg-[#8245ec] hover:bg-[#7138d1] hover:-translate-y-0.5 shadow-[0_0_25px_rgba(130,69,236,0.25)]"
                }`}
              >
                {isSending ? "Sending..." : "Send Message"}

                <FiSend
                  size={18}
                  className={!isSending ? "group-hover:translate-x-1 transition-transform" : ""}
                />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
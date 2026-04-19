import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PrimaryButton } from '@/components/PrimaryButton';
import { LinkCTA } from '@/components/LinkCTA';

gsap.registerPlugin(ScrollTrigger);

export function ContactPage() {
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!formRef.current) return;
    const fields = formRef.current.querySelectorAll('.form-field');
    gsap.fromTo(fields, { y: 20, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out',
      scrollTrigger: { trigger: formRef.current, start: 'top 80%' },
    });
  }, []);

  const [agreed, setAgreed] = useState(false);

  return (
    <main>
      {/* Hero */}
      <section className="w-full bg-daf-dark min-h-[50vh] flex flex-col items-center justify-center content-padding text-center">
        <h1 className="heading-1 text-white">Get in touch</h1>
        <p className="body-large text-white/70 mt-4 max-w-[600px]">
          We're here to help. Whether you have a question about our trucks, services, or need to find a dealer — reach out to us.
        </p>
      </section>

      {/* Contact Form + Info */}
      <section className="w-full bg-daf-light py-20 md:py-[120px] content-padding">
        <div className="max-w-daf mx-auto grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-10 md:gap-20">
          {/* Form */}
          <div ref={formRef}>
            <div className="form-field mb-6 opacity-0">
              <label className="body-text text-black block mb-2">Name *</label>
              <input
                type="text"
                className="w-full bg-white border border-black/15 rounded-lg px-4 py-[14px] body-text text-black placeholder:text-black/30 focus:border-daf-red focus:outline-none transition-colors"
                placeholder="Your full name"
              />
            </div>
            <div className="form-field mb-6 opacity-0">
              <label className="body-text text-black block mb-2">Email *</label>
              <input
                type="email"
                className="w-full bg-white border border-black/15 rounded-lg px-4 py-[14px] body-text text-black placeholder:text-black/30 focus:border-daf-red focus:outline-none transition-colors"
                placeholder="your@email.com"
              />
            </div>
            <div className="form-field mb-6 opacity-0">
              <label className="body-text text-black block mb-2">Phone</label>
              <input
                type="tel"
                className="w-full bg-white border border-black/15 rounded-lg px-4 py-[14px] body-text text-black placeholder:text-black/30 focus:border-daf-red focus:outline-none transition-colors"
                placeholder="+31 6 12 34 56 78"
              />
            </div>
            <div className="form-field mb-6 opacity-0">
              <label className="body-text text-black block mb-2">Subject *</label>
              <select className="w-full bg-white border border-black/15 rounded-lg px-4 py-[14px] body-text text-black focus:border-daf-red focus:outline-none transition-colors appearance-none">
                <option>Sales</option>
                <option>Service</option>
                <option>Parts</option>
                <option>Finance</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-field mb-6 opacity-0">
              <label className="body-text text-black block mb-2">Message *</label>
              <textarea
                rows={5}
                className="w-full bg-white border border-black/15 rounded-lg px-4 py-[14px] body-text text-black placeholder:text-black/30 focus:border-daf-red focus:outline-none transition-colors resize-none"
                placeholder="How can we help you?"
              />
            </div>
            <div className="form-field mb-8 opacity-0">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={() => setAgreed(!agreed)}
                  className="mt-1 w-4 h-4 accent-daf-red"
                />
                <span className="body-text text-black/60">I agree to the privacy policy</span>
              </label>
            </div>
            <div className="form-field opacity-0">
              <PrimaryButton fullWidth>Send message</PrimaryButton>
            </div>
          </div>

          {/* Info */}
          <div className="md:pl-8">
            <div className="mb-10">
              <h4 className="heading-4 text-black mb-4">Company Details</h4>
              <div className="body-text text-black/70 space-y-1">
                <p>DAF Trucks N.V.</p>
                <p>Hogehuysplein 1</p>
                <p>5461 AS Veghel</p>
                <p>The Netherlands</p>
              </div>
            </div>

            <div className="mb-10">
              <h4 className="heading-4 text-black mb-2">Phone</h4>
              <p className="heading-4 text-black">+31 413 49 91 11</p>
            </div>

            <div className="mb-10">
              <h4 className="heading-4 text-black mb-2">Email</h4>
              <p className="body-text text-daf-red">info@daftrucks.com</p>
            </div>

            <div className="mb-10">
              <h4 className="heading-4 text-black mb-4">Quick Links</h4>
              <div className="space-y-3">
                <LinkCTA to="/contact" dark>Find a dealer</LinkCTA>
                <br />
                <LinkCTA to="/about" dark>DAF in your country</LinkCTA>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {['FB', 'LI', 'YT', 'IG', 'X'].map((social) => (
                <span
                  key={social}
                  className="w-9 h-9 rounded-full border border-black/20 flex items-center justify-center text-black/60 text-[0.7rem] font-medium hover:border-black/40 hover:text-black transition-all duration-200 cursor-pointer"
                >
                  {social}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="w-full h-[300px] md:h-[400px]">
        <img
          src="/images/contact-map.jpg"
          alt="DAF Location Map"
          className="w-full h-full object-cover"
        />
      </section>
    </main>
  );
}

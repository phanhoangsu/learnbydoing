import { Calendar, Phone, Mail } from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";
import { BookingForm } from "../ui/BookingForm";

export function BookingSection() {
  return (
    <section id="booking" className="py-20 px-4 relative">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          badge="Get Started"
          title="Book Your Free Consultation"
          subtitle="Take the first step toward a career-ready future. Our team is here to help you choose the right path."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Info cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-blue-400" />
              </div>
              <h4 className="text-white font-bold mb-2">Schedule a Session</h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                Book a one-on-one consultation to discuss your career goals and
                get a personalized training plan.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-purple-400" />
              </div>
              <h4 className="text-white font-bold mb-2">Call Us</h4>
              <p className="text-gray-400 text-sm mb-2">
                Prefer to speak directly? Give us a call.
              </p>
              <a
                href="tel:+84123456789"
                className="text-blue-400 text-sm font-semibold hover:underline"
              >
                0962713569
              </a>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-green-400" />
              </div>
              <h4 className="text-white font-bold mb-2">Email Us</h4>
              <p className="text-gray-400 text-sm mb-2">
                Send us your questions anytime.
              </p>
              <a
                href="mailto:thunderbolt26@gmail.com"
                className="text-blue-400 text-sm font-semibold hover:underline"
              >
                thunderbolt26@gmail.com
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-2">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}

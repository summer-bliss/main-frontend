import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Mail, Phone, MapPin, Clock } from 'lucide-react';
import emailjs from '@emailjs/browser';

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const [eventType, setEventType] = useState('Wedding');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    location: '',
    guestCount: '',
    vision: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    // Individual template variables — one per form field
    // NOTE: 'name', 'email', 'time' are reserved by EmailJS — use prefixed keys instead
    const now = new Date();
    const templateParams = {
      client_name:  formData.name,
      client_email: formData.email,
      phone:        formData.phone       || 'Not provided',
      event_type:   eventType,
      event_date:   formData.eventDate,
      location:     formData.location,
      guest_count:  formData.guestCount  || 'Not specified',
      vision:       formData.vision      || 'Not provided',
      submitted_at: now.toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short' }),
      reply_to:     formData.email,
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      setIsSubmitted(true);
    } catch (err) {
      console.error('EmailJS error:', err);
      setErrorMsg('Something went wrong. Please try again or email us directly.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-28 px-6 md:px-12 max-w-7xl mx-auto min-h-screen bg-white">
      
      {/* HEADER STATEMENT */}
      <div className="max-w-3xl mb-16 md:mb-24">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-[0.4em] text-bliss-clay/60 block mb-4 font-medium"
        >
          Inquiries & Commissions
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-serif text-4xl md:text-6xl xl:text-7xl tracking-tight leading-[1.05] text-bliss-clay"
        >
          Let's preserve <br />
          <span className="font-light italic">your next chapter</span>.
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        
        {/* LEFT COLUMN: STUDIO DETAILS */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col gap-10 bg-[#FAF9F6] p-8 md:p-12 border border-bliss-clay/10"
        >
          <div>
            <h3 className="font-serif text-2xl mb-3 tracking-tight text-bliss-clay">Summer Bliss Studio</h3>
            <p className="text-xs md:text-sm text-bliss-clay/70 font-normal leading-relaxed">
              We accept a strictly limited roster of commissions each season to ensure undivided focus on every archival story.
            </p>
          </div>

          <div className="flex flex-col gap-5 pt-6 border-t border-bliss-clay/15 text-xs uppercase tracking-widest text-bliss-clay font-medium">
            <div className="flex items-center gap-3">
              <Mail size={16} strokeWidth={1.5} className="text-bliss-clay/60" />
              <span>studio@summerblissweddings.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={16} strokeWidth={1.5} className="text-bliss-clay/60" />
              <span>+44 (0) 20 7946 0912</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={16} strokeWidth={1.5} className="text-bliss-clay/60" />
              <span>London • Paris • Worldwide</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock size={16} strokeWidth={1.5} className="text-bliss-clay/60" />
              <span>Responses within 24–48 hours</span>
            </div>
          </div>

          <div className="pt-6 border-t border-bliss-clay/15">
            <span className="text-[10px] uppercase tracking-[0.25em] text-bliss-clay/60 block mb-2 font-semibold">2026 / 2027 Calendar</span>
            <p className="text-xs text-bliss-clay/70 font-normal leading-relaxed">
              Currently reviewing dates for destination weddings, European summer seasons, and winter intimate celebrations.
            </p>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: HIGH-CONTRAST FORM CANVAS */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-7"
        >
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-[#FAF9F6] border border-bliss-clay/10 p-10 md:p-16 text-center flex flex-col items-center justify-center min-h-[450px]"
              >
                <div className="w-12 h-12 rounded-full bg-bliss-clay text-white flex items-center justify-center mb-6">
                  <Check size={24} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-3xl md:text-4xl mb-4 tracking-tight text-bliss-clay">Inquiry Received.</h3>
                <p className="text-xs md:text-sm text-bliss-clay/80 font-normal max-w-md leading-relaxed mb-8">
                  Thank you, <span className="font-semibold text-bliss-clay">{formData.name}</span>. We have logged your details for <span className="italic font-serif">{formData.location || 'your event'}</span>. Our studio director will review availability and get back to you shortly.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', eventDate: '', location: '', guestCount: '', vision: '' });
                  }}
                  className="text-xs uppercase tracking-[0.2em] border-b border-bliss-clay pb-1 text-bliss-clay font-medium hover:opacity-60 transition-opacity cursor-pointer"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                
                {/* 1. SELECT EVENT TYPE TOGGLES */}
                <div className="flex flex-col gap-3">
                  <label className="text-xs uppercase tracking-widest text-bliss-clay font-semibold">
                    1. Celebration Type
                  </label>
                  <div className="flex gap-3 flex-wrap">
                    {['Wedding', 'Engagement', 'Both / Multiple Events'].map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setEventType(type)}
                        className={`px-5 py-2.5 text-xs uppercase tracking-wider font-medium transition-all cursor-pointer border ${
                          eventType === type
                            ? 'bg-bliss-clay text-white border-bliss-clay shadow-sm'
                            : 'bg-transparent text-bliss-clay/70 border-bliss-clay/30 hover:border-bliss-clay hover:text-bliss-clay'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. PERSONAL DETAILS GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-bliss-clay font-semibold">Your Full Name *</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Eleanor & Julian" 
                      className="bg-transparent border-b border-bliss-clay/30 py-2.5 text-sm text-bliss-clay font-medium focus:outline-none focus:border-bliss-clay transition-colors placeholder:text-bliss-clay/40" 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-bliss-clay font-semibold">Email Address *</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. eleanor@domain.com" 
                      className="bg-transparent border-b border-bliss-clay/30 py-2.5 text-sm text-bliss-clay font-medium focus:outline-none focus:border-bliss-clay transition-colors placeholder:text-bliss-clay/40" 
                    />
                  </div>
                </div>

                {/* 3. EVENT SPECIFICS: DATE & LOCATION SPLIT */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-bliss-clay font-semibold">
                      {eventType} Date *
                    </label>
                    <input 
                      type="text" 
                      name="eventDate"
                      required
                      value={formData.eventDate}
                      onChange={handleChange}
                      placeholder="e.g. October 14, 2026 or Fall 2026" 
                      className="bg-transparent border-b border-bliss-clay/30 py-2.5 text-sm text-bliss-clay font-medium focus:outline-none focus:border-bliss-clay transition-colors placeholder:text-bliss-clay/40" 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-bliss-clay font-semibold">
                      Destination / Venue Location *
                    </label>
                    <input 
                      type="text" 
                      name="location"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="e.g. Villa d'Este, Lake Como, Italy" 
                      className="bg-transparent border-b border-bliss-clay/30 py-2.5 text-sm text-bliss-clay font-medium focus:outline-none focus:border-bliss-clay transition-colors placeholder:text-bliss-clay/40" 
                    />
                  </div>
                </div>

                {/* 4. GUEST COUNT & VISION */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-bliss-clay font-semibold">Estimated Guest Count (Optional)</label>
                  <input 
                    type="text" 
                    name="guestCount"
                    value={formData.guestCount}
                    onChange={handleChange}
                    placeholder="e.g. Intimate (under 50) or Grand (150+)" 
                    className="bg-transparent border-b border-bliss-clay/30 py-2.5 text-sm text-bliss-clay font-medium focus:outline-none focus:border-bliss-clay transition-colors placeholder:text-bliss-clay/40" 
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-bliss-clay font-semibold">Tell Us About Your Vision & Priorities</label>
                  <textarea 
                    rows="4" 
                    name="vision"
                    value={formData.vision}
                    onChange={handleChange}
                    placeholder="Describe the aesthetic, feeling, or specific moments you want captured..." 
                    className="bg-transparent border-b border-bliss-clay/30 py-2.5 text-sm text-bliss-clay font-medium focus:outline-none focus:border-bliss-clay transition-colors resize-none placeholder:text-bliss-clay/40" 
                  />
                </div>

                {/* ERROR MESSAGE */}
                {errorMsg && (
                  <p className="text-xs text-red-500 tracking-wide -mt-4">{errorMsg}</p>
                )}

                {/* SUBMIT BUTTON */}
                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-bliss-clay text-white text-xs uppercase tracking-widest font-semibold mt-4 cursor-pointer hover:bg-bliss-clay/90 transition-colors flex justify-center items-center gap-2 disabled:opacity-60"
                >
                  {isLoading ? (
                    <span className="animate-pulse">Sending Inquiry...</span>
                  ) : (
                    <span>Submit Commission Inquiry</span>
                  )}
                </motion.button>

              </form>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
}
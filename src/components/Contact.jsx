import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  FileDown, 
  Send, 
  CheckCircle2, 
  Copy, 
  Check, 
  Sparkles, 
  AlertCircle 
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'Enterprise Engineering',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please provide your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please enter a message of at least 10 characters.';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate sending & trigger confetti
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#e50914', '#ff334b', '#ffffff', '#222222']
        });
      } catch (err) {
        // Safe fallback
      }

      // Reset form after short delay
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          category: 'Enterprise Engineering',
          message: ''
        });
      }, 3000);
    }, 700);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-crimson/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-red-950/25 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="space-y-4 mb-16 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-elevated border border-white/10 text-xs font-mono text-crimson tracking-wider shadow-lg">
          <Sparkles className="w-3.5 h-3.5" />
          <span>CHAPTER 04 • DIRECT CONNECTION</span>
        </div>
        <h2 className="font-display font-black text-4xl sm:text-6xl text-white tracking-tight uppercase">
          INITIATE A CONVERSATION
        </h2>
        <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed">
          Open to full-stack engineering roles, enterprise digital transformation projects, and local AI initiatives.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        
        {/* Left Column: Direct Contact Details & Links */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 rounded-3xl bg-surface-muted/80 border border-white/10 backdrop-blur-md space-y-6">
            <h3 className="font-display font-bold text-2xl text-white flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-crimson" />
              Contact Information
            </h3>

            <p className="text-sm text-neutral-300 font-light leading-relaxed">
              Based in Chennai, India. Available for engineering discussions, technical consultations, and full-time software developer opportunities.
            </p>

            <div className="space-y-4 pt-2">
              {/* Email Card with Copy */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-between gap-3 group hover:border-crimson/40 transition-colors">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-xl bg-crimson/10 border border-crimson/30 flex items-center justify-center text-crimson shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[10px] font-mono text-neutral-400 uppercase block">
                      Primary Email
                    </span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-xs sm:text-sm font-semibold text-white hover:text-crimson-bright truncate block transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-surface-elevated hover:bg-crimson text-neutral-300 hover:text-white transition-all shrink-0"
                  aria-label="Copy Email Address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Card */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 flex items-center gap-3 group hover:border-crimson/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-crimson/10 border border-crimson/30 flex items-center justify-center text-crimson shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-neutral-400 uppercase block">
                    Direct Phone / WhatsApp
                  </span>
                  <a
                    href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                    className="text-xs sm:text-sm font-semibold text-white hover:text-crimson-bright transition-colors"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-crimson/10 border border-crimson/30 flex items-center justify-center text-crimson shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-neutral-400 uppercase block">
                    Location & Timezone
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    {personalInfo.location}
                  </span>
                  <div className="text-[11px] font-mono text-neutral-400">
                    {personalInfo.timezone}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Link Cards & Resume */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest block">
                Professional Profiles & Artifacts
              </span>
              
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-elevated hover:bg-crimson border border-white/10 hover:border-crimson text-xs font-semibold text-white transition-all shadow-md group"
                >
                  <Linkedin className="w-4 h-4 text-crimson group-hover:text-white" />
                  <span>LinkedIn Profile</span>
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-elevated hover:bg-crimson border border-white/10 hover:border-crimson text-xs font-semibold text-white transition-all shadow-md group"
                >
                  <Github className="w-4 h-4 text-crimson group-hover:text-white" />
                  <span>GitHub Profile</span>
                </a>
              </div>

              <a
                href={personalInfo.resumePath}
                download="Tamil_Arasan_Resume.pdf"
                className="w-full flex items-center justify-center gap-2.5 p-3.5 rounded-xl bg-gradient-to-r from-crimson to-crimson-dark hover:from-crimson-bright hover:to-crimson text-xs font-bold tracking-wide text-white transition-all shadow-lg shadow-crimson/30"
              >
                <FileDown className="w-4 h-4" />
                <span>DOWNLOAD RESUME (PDF)</span>
              </a>
            </div>

          </div>
        </div>

        {/* Right Column: Validated Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-8 sm:p-10 rounded-3xl bg-surface-muted/80 border border-white/10 backdrop-blur-md shadow-2xl relative">
            <h3 className="font-display font-bold text-2xl text-white mb-2">
              Send a Direct Message
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 font-light mb-6">
              Fill out the verified form below or email directly at <strong className="text-white">{personalInfo.email}</strong>.
            </p>

            {isSubmitted ? (
              <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-3 animate-in fade-in zoom-in-95 duration-300">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-display font-bold text-xl text-white">
                  Message Dispatched Successfully!
                </h4>
                <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto">
                  Thank you for reaching out, {formData.name || 'there'}. I have received your notification and will follow up with you promptly.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-3 px-5 py-2 rounded-xl bg-surface-elevated border border-white/10 text-xs font-semibold text-white hover:bg-white/[0.08] transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name Input */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-mono text-neutral-300 uppercase tracking-wider block">
                    Your Name <span className="text-crimson">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alexander Vance"
                    className={`w-full px-4 py-3 rounded-xl bg-black/50 border text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-1 transition-all ${
                      errors.name
                        ? 'border-crimson focus:ring-crimson'
                        : 'border-white/10 focus:border-crimson focus:ring-crimson/50'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-[11px] font-mono text-crimson flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Input */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-mono text-neutral-300 uppercase tracking-wider block">
                    Your Email Address <span className="text-crimson">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. alexander@enterprise.com"
                    className={`w-full px-4 py-3 rounded-xl bg-black/50 border text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-1 transition-all ${
                      errors.email
                        ? 'border-crimson focus:ring-crimson'
                        : 'border-white/10 focus:border-crimson focus:ring-crimson/50'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] font-mono text-crimson flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Inquiry Category */}
                <div className="space-y-1.5">
                  <label htmlFor="category" className="text-xs font-mono text-neutral-300 uppercase tracking-wider block">
                    Inquiry Topic
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-crimson focus:ring-1 focus:ring-crimson/50 transition-all"
                  >
                    <option value="Enterprise Engineering" className="bg-surface-elevated text-white">Full-Stack Enterprise Engineering</option>
                    <option value="Industrial Digitalization" className="bg-surface-elevated text-white">Industrial Digitalization & Kiosks</option>
                    <option value="AI Agent Pipeline" className="bg-surface-elevated text-white">Local AI & RAG Agent Systems</option>
                    <option value="Full-Time Hiring" className="bg-surface-elevated text-white">Full-Time Career Opportunities</option>
                    <option value="General Conversation" className="bg-surface-elevated text-white">General Technical Discussion</option>
                  </select>
                </div>

                {/* Message Input */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-mono text-neutral-300 uppercase tracking-wider block">
                    Message Specification <span className="text-crimson">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, engineering inquiry, or role requirements..."
                    className={`w-full px-4 py-3 rounded-xl bg-black/50 border text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-1 transition-all resize-none ${
                      errors.message
                        ? 'border-crimson focus:ring-crimson'
                        : 'border-white/10 focus:border-crimson focus:ring-crimson/50'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[11px] font-mono text-crimson flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-crimson hover:bg-crimson-bright text-white text-sm font-bold tracking-wider uppercase transition-all shadow-xl shadow-crimson/30 hover:shadow-crimson/60 disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    <span>DISPATCHING ENCRYPTED PAYLOAD...</span>
                  ) : (
                    <>
                      <span>TRANSMIT MESSAGE</span>
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}


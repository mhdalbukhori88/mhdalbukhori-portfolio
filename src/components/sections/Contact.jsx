import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { personal } from '../../data/personal';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { Mail, Phone, MapPin, Clock, MessageSquare, Linkedin, Instagram, Github, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: 'Job Opportunity',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    { icon: Mail, value: personal.email, label: "Email", href: `mailto:${personal.email}` },
    { icon: Phone, value: personal.phone, label: "Phone / WhatsApp", href: `tel:${personal.phone}` },
    { icon: MapPin, value: personal.location, label: "Location" },
    { icon: Clock, value: "Within 24 hours", label: "Response Time" }
  ];

  const socialLinks = [
    { icon: Linkedin, href: personal.linkedin, label: 'LinkedIn', color: 'hover:bg-[#0077b5]' },
    { icon: Github, href: personal.github, label: 'GitHub', color: 'hover:bg-[#333]' },
    { icon: Instagram, href: personal.instagram, label: 'Instagram', color: 'hover:bg-[#e1306c]' },
    { icon: MessageSquare, href: personal.whatsapp, label: 'WhatsApp', color: 'hover:bg-[#25d366]' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when editing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full Name is required.';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address.';
      }
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message content is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API request dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        subject: 'Job Opportunity',
        message: ''
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-50/20 dark:bg-slate-900/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 items-start text-left">
          <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2 font-heading">
            Contact
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
            Get In Touch
          </h2>
          <div className="h-1 w-12 bg-accent mt-4 rounded-full"></div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          {/* Left Column - Contact Details */}
          <motion.div 
            className="lg:col-span-5 flex flex-col items-start text-left"
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight mb-4">
              Let's Work Together
            </h3>
            
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
              Have a project, job opportunity, or just want to say hello? My inbox is always open. I'll review your details and get back to you within 24 hours.
            </p>

            {/* Structured details */}
            <div className="space-y-4 mb-8 w-full">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.label} className="flex items-center gap-4">
                    <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-accent border border-slate-200/50 dark:border-slate-700/50 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        {info.label}
                      </span>
                      {info.href ? (
                        <a 
                          href={info.href}
                          className="text-sm sm:text-base font-semibold text-slate-850 dark:text-slate-200 hover:text-accent dark:hover:text-accent transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <span className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200">
                          {info.value}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social handles list */}
            <div className="flex flex-col gap-3 w-full">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Follow My Socials
              </span>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`p-3 rounded-xl bg-white dark:bg-slate-800 text-slate-500 hover:text-white dark:text-slate-400 dark:hover:text-white border border-slate-200/50 dark:border-slate-700/50 shadow-sm transition-all duration-300 ${social.color}`}
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Form Card */}
          <motion.div 
            className="lg:col-span-7 w-full contact-form-col"
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card 
              className="p-6 md:p-8 bg-white dark:bg-slate-800/80 border-slate-200/60 dark:border-slate-700/50"
              hover={false}
            >
              {isSubmitted ? (
                /* Success Message State */
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <div className="p-4 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 mb-6 border border-emerald-100 dark:border-emerald-500/10">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-white mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6">
                    Thank you for reaching out, your message has been dispatched. I'll get back to you within 24 hours.
                  </p>
                  <Button 
                    onClick={() => setIsSubmitted(false)} 
                    variant="outline" 
                    size="sm"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                /* Main Form State */
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  
                  {/* Row 1: Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label htmlFor="name" className="text-xs font-semibold text-slate-700 dark:text-slate-350 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-1 focus:ring-accent ${errors.name ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700'}`}
                        placeholder="John Doe"
                      />
                      {errors.name && <span className="text-[10px] text-red-500 mt-1 font-semibold">{errors.name}</span>}
                    </div>

                    <div className="flex flex-col">
                      <label htmlFor="email" className="text-xs font-semibold text-slate-700 dark:text-slate-350 mb-1.5">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-1 focus:ring-accent ${errors.email ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700'}`}
                        placeholder="johndoe@example.com"
                      />
                      {errors.email && <span className="text-[10px] text-red-500 mt-1 font-semibold">{errors.email}</span>}
                    </div>
                  </div>

                  {/* Row 2: Company + Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label htmlFor="company" className="text-xs font-semibold text-slate-700 dark:text-slate-350 mb-1.5">
                        Company <span className="text-slate-400 text-[10px] font-normal">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-1 border-slate-200 dark:border-slate-700 focus:ring-accent"
                        placeholder="Tech Corp"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label htmlFor="subject" className="text-xs font-semibold text-slate-700 dark:text-slate-350 mb-1.5">
                        Subject <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-1 border-slate-200 dark:border-slate-700 focus:ring-accent"
                      >
                        <option value="Job Opportunity">Job Opportunity</option>
                        <option value="Freelance Project">Freelance Project</option>
                        <option value="Collaboration">Collaboration</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Message */}
                  <div className="flex flex-col">
                    <label htmlFor="message" className="text-xs font-semibold text-slate-700 dark:text-slate-350 mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={`px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-1 focus:ring-accent resize-none ${errors.message ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700'}`}
                      placeholder="Hi Bukhori, I would love to collaborate on a fullstack development task..."
                    ></textarea>
                    {errors.message && <span className="text-[10px] text-red-500 mt-1 font-semibold">{errors.message}</span>}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    icon={Send}
                    disabled={isSubmitting}
                    className="w-full mt-2"
                  >
                    {isSubmitting ? 'Sending Message...' : 'Send Message'}
                  </Button>

                </form>
              )}
            </Card>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

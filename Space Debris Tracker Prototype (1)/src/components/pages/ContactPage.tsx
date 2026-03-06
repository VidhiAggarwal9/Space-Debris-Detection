import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Send, Mail, MessageCircle, User, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';

interface ContactPageProps {
  onPageChange: (page: string) => void;
}

export function ContactPage({ onPageChange }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after success message
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      content: 'research@spacedebrislntracker.org',
      description: 'Get in touch for collaboration opportunities'
    },
    {
      icon: MapPin,
      title: 'Location',
      content: 'Global Research Network',
      description: 'Distributed team across multiple continents'
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (555) 123-SPACE',
      description: 'Available during business hours EST'
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      name: 'GitHub',
      url: '#',
      color: 'hover:text-purple-400'
    },
    {
      icon: Linkedin,
      name: 'LinkedIn',
      url: '#',
      color: 'hover:text-blue-400'
    },
    {
      icon: Twitter,
      name: 'Twitter',
      url: '#',
      color: 'hover:text-cyan-400'
    }
  ];

  return (
    <div className="min-h-screen px-6 py-8">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <Button
            variant="outline"
            onClick={() => onPageChange('home')}
            className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent font-heading">
              Contact Us
            </h1>
            <p className="text-gray-400 mt-2 font-body">
              Get in touch to collaborate on space debris research and monitoring
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="relative p-8 rounded-xl border border-cyan-400/20 bg-gradient-to-br from-black/50 to-gray-900/50 backdrop-blur-sm">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 font-heading">
                <MessageCircle className="w-6 h-6 text-cyan-400" />
                Send us a Message
              </h2>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 bg-green-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-green-400 mb-2">Message Sent!</h3>
                  <p className="text-gray-300">Thank you for reaching out. We'll get back to you soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400/60" />
                      <Input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="pl-10 bg-gray-800/50 border-cyan-400/30 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-cyan-400/20 rounded-lg"
                      />
                    </div>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400/60" />
                      <Input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="pl-10 bg-gray-800/50 border-cyan-400/30 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-cyan-400/20 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <MessageCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400/60" />
                    <Input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="pl-10 bg-gray-800/50 border-cyan-400/30 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-cyan-400/20 rounded-lg"
                    />
                  </div>

                  <div>
                    <Textarea
                      name="message"
                      placeholder="Your message..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="bg-gray-800/50 border-cyan-400/30 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-cyan-400/20 rounded-lg resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white border-0 rounded-lg shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:shadow-[0_0_40px_rgba(34,211,238,0.6)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <Send className="w-5 h-5" />
                        Send Message
                      </div>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Response Time Information - Moved to Left Side */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="p-6 rounded-xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-purple-600/10"
            >
              <h3 className="text-lg font-semibold text-white mb-4 font-heading text-center">Response Times</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300 font-body">General Inquiry</span>
                  <span className="text-cyan-400 font-mono text-sm">24-48 hours</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300 font-body">Partnership Requests</span>
                  <span className="text-cyan-400 font-mono text-sm">3-5 business days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300 font-body">Emergency Contacts</span>
                  <span className="text-red-400 font-mono text-sm">Within 2 hours</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm mt-4 font-body text-center">
                For urgent space debris collision alerts, please contact your local space agency directly.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="group p-6 rounded-xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/5 to-purple-600/5 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <info.icon className="w-8 h-8 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-cyan-400 transition-colors duration-300 font-heading">
                        {info.title}
                      </h3>
                      <p className="text-cyan-400 font-mono mb-2">{info.content}</p>
                      <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300 font-body">
                        {info.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="p-6 rounded-xl border border-cyan-400/20 bg-gradient-to-br from-black/50 to-gray-900/50 backdrop-blur-sm"
            >
              <h3 className="text-lg font-semibold text-white mb-3 font-heading text-center">Collaboration Opportunities</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4 font-body text-center">
                We welcome partnerships with space agencies, research institutions, and technology companies 
                interested in advancing space situational awareness and debris mitigation.
              </p>
              <ul className="text-sm text-gray-400 space-y-1 font-body text-center list-none">
                <li>• Research collaborations</li>
                <li>• Data sharing agreements</li>
                <li>• Technology partnerships</li>
                <li>• Educational programs</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
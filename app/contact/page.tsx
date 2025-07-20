'use client';

import { useState } from 'react';
import Layout from '../../components/Layout';
import CyberButton from '../../components/CyberButton';
import TerminalWindow from '../../components/TerminalWindow';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => {
        setSubmitStatus('');
      }, 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      title: 'Security Operations Center',
      details: [
        { label: 'Emergency Hotline', value: '+1-800-CYBER-SOC', icon: 'ri-phone-line' },
        { label: 'Incident Response', value: 'soc@cybershield.com', icon: 'ri-mail-line' },
        { label: 'Response Time', value: '< 15 minutes', icon: 'ri-time-line' }
      ]
    },
    {
      title: 'Technical Support',
      details: [
        { label: 'Support Portal', value: 'support.cybershield.com', icon: 'ri-customer-service-2-line' },
        { label: 'Documentation', value: 'docs.cybershield.com', icon: 'ri-file-text-line' },
        { label: 'Status Page', value: 'status.cybershield.com', icon: 'ri-dashboard-line' }
      ]
    },
    {
      title: 'Business Inquiries',
      details: [
        { label: 'Sales Team', value: 'sales@cybershield.com', icon: 'ri-briefcase-line' },
        { label: 'Partnerships', value: 'partners@cybershield.com', icon: 'ri-handshake-line' },
        { label: 'Enterprise', value: 'enterprise@cybershield.com', icon: 'ri-building-line' }
      ]
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-cyan-400 mb-4" style={{ fontFamily: 'Orbitron, monospace' }}>
              SECURE COMMUNICATION
            </h1>
            <p className="text-xl text-cyan-300" style={{ fontFamily: 'VT323, monospace' }}>
              Connect with our cybersecurity experts through encrypted channels
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="space-y-6">
              <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-6">Send Encrypted Message</h3>
                
                <form id="contact-form" onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-cyan-400 text-sm font-bold mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 bg-gray-900/50 border border-cyan-400/50 rounded-lg text-cyan-300 focus:border-cyan-400 focus:outline-none transition-colors text-sm"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label className="block text-cyan-400 text-sm font-bold mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 bg-gray-900/50 border border-cyan-400/50 rounded-lg text-cyan-300 focus:border-cyan-400 focus:outline-none transition-colors text-sm"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-cyan-400 text-sm font-bold mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 bg-gray-900/50 border border-cyan-400/50 rounded-lg text-cyan-300 focus:border-cyan-400 focus:outline-none transition-colors text-sm"
                      placeholder="Message subject"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-cyan-400 text-sm font-bold mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      maxLength={500}
                      rows={6}
                      className="w-full px-3 py-2 bg-gray-900/50 border border-cyan-400/50 rounded-lg text-cyan-300 focus:border-cyan-400 focus:outline-none transition-colors text-sm resize-none"
                      placeholder="Describe your security concerns or questions..."
                    ></textarea>
                    <div className="text-right text-xs text-cyan-400 mt-1">
                      {formData.message.length}/500 characters
                    </div>
                  </div>

                  <CyberButton
                    type="submit"
                    disabled={isSubmitting || formData.message.length > 500}
                    className="w-full"
                  >
                    {isSubmitting ? 'ENCRYPTING & SENDING...' : 'SEND SECURE MESSAGE'}
                  </CyberButton>
                </form>

                {submitStatus === 'success' && (
                  <div className="mt-4 p-4 bg-green-900/20 border border-green-400/50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <i className="ri-checkbox-circle-line text-green-400 w-5 h-5 flex items-center justify-center"></i>
                      <span className="text-green-400 font-bold">Message Sent Successfully</span>
                    </div>
                    <p className="text-green-300 text-sm mt-1">
                      Your encrypted message has been transmitted to our security team. 
                      Expect a response within 24 hours.
                    </p>
                  </div>
                )}
              </div>

              {/* Encryption Info */}
              <div className="bg-black/90 border border-green-400/50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-green-400 mb-4">Security Protocol</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <i className="ri-shield-check-line text-green-400 text-lg w-5 h-5 flex items-center justify-center"></i>
                    <span className="text-cyan-300">End-to-end AES-256 encryption</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="ri-lock-line text-green-400 text-lg w-5 h-5 flex items-center justify-center"></i>
                    <span className="text-cyan-300">Zero-knowledge data handling</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="ri-delete-bin-line text-green-400 text-lg w-5 h-5 flex items-center justify-center"></i>
                    <span className="text-cyan-300">Auto-delete after 30 days</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="ri-shield-flash-line text-green-400 text-lg w-5 h-5 flex items-center justify-center"></i>
                    <span className="text-cyan-300">GDPR & SOC2 compliant</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information & Terminal */}
            <div className="space-y-6">
              {/* Contact Cards */}
              <div className="space-y-4">
                {contactInfo.map((section, index) => (
                  <div key={index} className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                    <h3 className="text-lg font-bold text-cyan-400 mb-4">{section.title}</h3>
                    <div className="space-y-3">
                      {section.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <i className={`${detail.icon} text-cyan-400 text-lg w-5 h-5 flex items-center justify-center`}></i>
                            <span className="text-cyan-300 text-sm">{detail.label}</span>
                          </div>
                          <span className="text-cyan-400 font-mono text-sm">{detail.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Communication Terminal */}
              <TerminalWindow title="Secure Channel Monitor" className="h-64">
                <div className="space-y-1">
                  <div className="text-green-400">$ CyberShield Communication Hub v2.1</div>
                  <div className="text-green-400">$ Encryption: AES-256-GCM ACTIVE</div>
                  <div className="text-green-400">$ Secure tunnel established</div>
                  <div className="text-cyan-400">$ Monitoring incoming transmissions...</div>
                  <div className="text-yellow-400">$ Priority queue: 3 messages pending</div>
                  <div className="text-green-400">$ Response team: ONLINE</div>
                  <div className="text-green-400">$ Average response time: 14 minutes</div>
                  <div className="text-cyan-400">$ Status: Ready to receive encrypted data</div>
                  <div className="text-green-400 animate-pulse">$ Awaiting secure transmission...</div>
                </div>
              </TerminalWindow>

              {/* Emergency Contact */}
              <div className="bg-red-900/20 border border-red-400/50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-red-400 mb-4">
                  <i className="ri-alarm-warning-line mr-2 w-5 h-5 inline-flex items-center justify-center"></i>
                  EMERGENCY RESPONSE
                </h3>
                <p className="text-red-300 text-sm mb-4">
                  For critical security incidents requiring immediate attention:
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <i className="ri-phone-line text-red-400 text-lg w-5 h-5 flex items-center justify-center"></i>
                    <span className="text-red-400 font-mono">+1-800-EMERGENCY</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="ri-mail-line text-red-400 text-lg w-5 h-5 flex items-center justify-center"></i>
                    <span className="text-red-400 font-mono">alert@cybershield.com</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-red-800/20 rounded-lg">
                  <p className="text-red-300 text-xs">
                    * Emergency line monitored 24/7 by certified incident response specialists
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
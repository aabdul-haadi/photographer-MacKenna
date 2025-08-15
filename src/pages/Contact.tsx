import React, { useState } from 'react';
import { Mail, MapPin, Clock, Instagram, Facebook, Phone, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const faqItems = [
    {
      question: "How far in advance should I book?",
      answer: "I recommend booking 2-4 weeks in advance, especially during peak seasons (spring and fall). For weddings, booking 6-12 months ahead is ideal."
    },
    {
      question: "What should we wear for our session?",
      answer: "I provide a detailed style guide after booking! Generally, I recommend coordinating colors rather than matching exactly, and choosing outfits that reflect your personality while being comfortable."
    },
    {
      question: "What happens if it rains?",
      answer: "Southern Indiana weather can be unpredictable! If we need to reschedule due to weather, we'll find a new date that works for both of us at no additional charge."
    },
    {
      question: "Do you provide props?",
      answer: "I have a collection of props available for certain session types, especially senior portraits. I'm also happy to incorporate any meaningful items you'd like to bring!"
    },
    {
      question: "How long until I receive my photos?",
      answer: "You can expect to receive your edited photos within 2-4 weeks after your session. Wedding galleries typically take 4-6 weeks due to the larger volume of images."
    },
    {
      question: "Can we include our pets?",
      answer: "Absolutely! I love photographing families with their fur babies. Just let me know in advance so I can plan accordingly and maybe bring some treats!"
    }
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen py-16 flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Send className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-stone-800">Message Sent!</h1>
            <p className="text-lg text-stone-600 leading-relaxed">
              Thank you for reaching out! I've received your message and will get back to you within 24 hours. 
              I can't wait to connect and learn more about how I can help capture your special moments.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="bg-amber-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-800 transition-colors duration-200"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-5xl font-serif font-bold text-stone-800">Let's Connect</h1>
          <div className="w-16 h-1 bg-amber-600 rounded-full mx-auto"></div>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            I'd love to hear from you! Whether you have questions about sessions, want to chat about your vision, 
            or just want to say hello, I'm here for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
              <h2 className="text-2xl font-serif font-bold text-stone-800">Get in Touch</h2>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Mail className="h-6 w-6 text-amber-700 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-medium text-stone-800">Email</div>
                    <a href="mailto:kennacapturesphotography@gmail.com" className="text-stone-600 hover:text-amber-700 transition-colors">
                      kennacapturesphotography@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="h-6 w-6 text-amber-700 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-medium text-stone-800">Location</div>
                    <div className="text-stone-600">Southern Indiana</div>
                    <div className="text-sm text-stone-500">Serving a 30-mile radius</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="h-6 w-6 text-amber-700 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-medium text-stone-800">Response Time</div>
                    <div className="text-stone-600">Within 24 hours</div>
                    <div className="text-sm text-stone-500">Usually much faster!</div>
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-200 pt-6">
                <div className="flex items-center justify-center space-x-4">
                  <a href="#" className="text-stone-600 hover:text-amber-700 transition-colors">
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a href="#" className="text-stone-600 hover:text-amber-700 transition-colors">
                    <Facebook className="h-6 w-6" />
                  </a>
                </div>
                <p className="text-center text-sm text-stone-600 mt-2">Follow for daily updates!</p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-amber-50 rounded-2xl p-6">
              <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">Why Choose Kenna Captures?</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                  <span className="text-stone-700">5+ years of experience</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                  <span className="text-stone-700">200+ happy families served</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                  <span className="text-stone-700">Specialized in family & children</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                  <span className="text-stone-700">Pet-friendly sessions welcome</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
              <h2 className="text-2xl font-serif font-bold text-stone-800">Send me a Message</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-stone-700 mb-2">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="">Select a subject</option>
                  <option value="session-inquiry">Session Inquiry</option>
                  <option value="pricing-question">Pricing Question</option>
                  <option value="wedding-photography">Wedding Photography</option>
                  <option value="general-question">General Question</option>
                  <option value="collaboration">Collaboration Opportunity</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-2">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your photography needs, questions, or just say hello!"
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-700 text-white py-4 px-8 rounded-lg text-lg font-semibold hover:bg-amber-800 transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <Send className="h-5 w-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl font-serif font-bold text-stone-800">Frequently Asked Questions</h2>
            <div className="w-16 h-1 bg-amber-600 rounded-full mx-auto"></div>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Here are answers to some common questions I receive
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqItems.map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-stone-800 mb-3">{item.question}</h3>
                <p className="text-stone-600 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-stone-600">
              Don't see your question answered? 
              <span className="text-amber-700 font-medium"> Send me a message and I'll get back to you right away!</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Camera, Check } from 'lucide-react';

const Booking = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    sessionType: '',
    preferredDate: '',
    alternateDate: '',
    location: '',
    subjects: '',
    message: '',
    referral: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const sessionTypes = [
    { value: 'mini', label: 'Mini Session - $175', duration: '30 minutes' },
    { value: 'full', label: 'Full Session - $350', duration: '60 minutes' },
    { value: 'extended', label: 'Extended Family - $500', duration: '90 minutes' },
    { value: 'senior-classic', label: 'Classic Senior - $250', duration: '45 minutes' },
    { value: 'senior-deluxe', label: 'Deluxe Senior - $400', duration: '90 minutes' },
    { value: 'senior-ultimate', label: 'Ultimate Senior - $650', duration: '2.5 hours' },
    { value: 'maternity', label: 'Maternity Session - $350', duration: '60 minutes' },
    { value: 'newborn', label: 'Newborn Session - $400', duration: '2-3 hours' },
    { value: 'wedding', label: 'Wedding Photography - Starting at $1,400', duration: 'Various packages' },
    { value: 'grow-with-me', label: 'Grow with Me Package - $1,300', duration: '4 sessions' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen py-16 flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-stone-800">Booking Request Received!</h1>
            <p className="text-lg text-stone-600 leading-relaxed">
              Thank you for your interest in working with Kenna Captures! I've received your booking request 
              and will get back to you within 24 hours to confirm availability and discuss the details of your session.
            </p>
            <p className="text-stone-600">
              In the meantime, feel free to check out my portfolio and follow me on social media for the latest work and updates.
            </p>
            <div className="pt-4">
              <button
                onClick={() => setIsSubmitted(false)}
                className="bg-amber-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-800 transition-colors duration-200"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-5xl font-serif font-bold text-stone-800">Book Your Session</h1>
          <div className="w-16 h-1 bg-amber-600 rounded-full mx-auto"></div>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Let's create beautiful memories together! Fill out the form below and I'll get back to you within 24 hours.
          </p>
        </div>

        {/* Booking Process */}
        <div className="bg-amber-50 rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-serif font-bold text-stone-800 mb-4">Booking Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start space-x-3">
              <div className="bg-amber-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</div>
              <div>
                <h3 className="font-semibold text-stone-800">Submit Request</h3>
                <p className="text-sm text-stone-600">Fill out the booking form with your details and preferences</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-amber-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</div>
              <div>
                <h3 className="font-semibold text-stone-800">Consultation</h3>
                <p className="text-sm text-stone-600">I'll contact you to discuss details and finalize your session</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-amber-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</div>
              <div>
                <h3 className="font-semibold text-stone-800">Capture Memories</h3>
                <p className="text-sm text-stone-600">Enjoy your session and receive your beautiful images</p>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-stone-800">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-stone-700 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-stone-700 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Session Details */}
          <div className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-stone-800">Session Details</h2>
            <div>
              <label htmlFor="sessionType" className="block text-sm font-medium text-stone-700 mb-2">
                Session Type *
              </label>
              <select
                id="sessionType"
                name="sessionType"
                required
                value={formData.sessionType}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="">Select a session type</option>
                {sessionTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label} ({type.duration})
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="preferredDate" className="block text-sm font-medium text-stone-700 mb-2">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  id="preferredDate"
                  name="preferredDate"
                  required
                  value={formData.preferredDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="alternateDate" className="block text-sm font-medium text-stone-700 mb-2">
                  Alternate Date
                </label>
                <input
                  type="date"
                  id="alternateDate"
                  name="alternateDate"
                  value={formData.alternateDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-stone-700 mb-2">
                Preferred Location
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Park, beach, your home, etc."
                className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="subjects" className="block text-sm font-medium text-stone-700 mb-2">
                Who will be photographed?
              </label>
              <input
                type="text"
                id="subjects"
                name="subjects"
                value={formData.subjects}
                onChange={handleChange}
                placeholder="Family of 4, couple, senior, etc."
                className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Additional Information */}
          <div className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-stone-800">Additional Information</h2>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-2">
                Tell me about your vision
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your vision, any special requests, or questions you have..."
                className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="referral" className="block text-sm font-medium text-stone-700 mb-2">
                How did you hear about me?
              </label>
              <select
                id="referral"
                name="referral"
                value={formData.referral}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="">Please select</option>
                <option value="instagram">Instagram</option>
                <option value="facebook">Facebook</option>
                <option value="google">Google Search</option>
                <option value="referral">Friend/Family Referral</option>
                <option value="website">Website</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              className="w-full bg-amber-700 text-white py-4 px-8 rounded-lg text-lg font-semibold hover:bg-amber-800 transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <Camera className="h-5 w-5" />
              <span>Submit Booking Request</span>
            </button>
          </div>

          <p className="text-sm text-stone-600 text-center">
            By submitting this form, you agree to receive email communications about your session. 
            I'll respond within 24 hours to confirm availability and next steps.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Booking;
import React from 'react';
import { Check, Heart, Star, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const pricingPackages = [
    {
      category: "Portrait Sessions",
      packages: [
        {
          name: "Mini Session",
          price: "$175",
          duration: "30 minutes",
          images: "15-20 edited images",
          delivery: "Online gallery within 2 weeks",
          features: [
            "Perfect for small families or couples",
            "One outfit change",
            "Choice of location within 20 miles",
            "High-resolution digital download",
            "Print release included"
          ],
          popular: false
        },
        {
          name: "Full Session",
          price: "$350",
          duration: "60 minutes",
          images: "40-60 edited images",
          delivery: "Online gallery within 2 weeks",
          features: [
            "Ideal for families of any size",
            "Multiple outfit changes",
            "Choice of location within 30 miles",
            "High-resolution digital download",
            "Print release included",
            "Complimentary consultation"
          ],
          popular: true
        },
        {
          name: "Extended Family Session",
          price: "$500",
          duration: "90 minutes",
          images: "60-80 edited images",
          delivery: "Online gallery within 2 weeks",
          features: [
            "Perfect for large families or multiple generations",
            "Multiple outfit changes",
            "Choice of location within 30 miles",
            "High-resolution digital download",
            "Print release included",
            "Complimentary consultation",
            "Group and individual shots"
          ],
          popular: false
        }
      ]
    },
    {
      category: "Senior Portraits",
      packages: [
        {
          name: "Classic Senior Package",
          price: "$250",
          duration: "45 minutes",
          images: "25-30 edited images",
          delivery: "Online gallery within 2 weeks",
          features: [
            "One outfit change",
            "One location",
            "High-resolution digital download",
            "Print release included",
            "Senior planning guide"
          ],
          popular: false
        },
        {
          name: "Deluxe Senior Experience",
          price: "$400",
          duration: "90 minutes",
          images: "50-60 edited images",
          delivery: "Online gallery within 2 weeks",
          features: [
            "Three outfit changes",
            "Two locations",
            "High-resolution digital download",
            "Print release included",
            "Senior planning guide",
            "Props and accessories provided"
          ],
          popular: true
        },
        {
          name: "Ultimate Senior Experience",
          price: "$650",
          duration: "2.5 hours",
          images: "80-100 edited images",
          delivery: "Online gallery within 2 weeks",
          features: [
            "Unlimited outfit changes",
            "Multiple locations",
            "High-resolution digital download",
            "Print release included",
            "Senior planning guide",
            "Props and accessories provided",
            "Hair and makeup recommendations",
            "Payment plans available"
          ],
          popular: false
        }
      ]
    },
    {
      category: "Special Packages",
      packages: [
        {
          name: "Grow with Me Package",
          price: "$1,300",
          duration: "4 sessions over 12 months",
          images: "30-40 images per session",
          delivery: "Online galleries after each session",
          features: [
            "Perfect for expecting families",
            "Maternity, newborn, 6-month, and 1-year sessions",
            "Consistent storytelling throughout baby's first year",
            "20% savings compared to individual bookings",
            "Priority scheduling",
            "Complimentary milestone cards"
          ],
          popular: true
        }
      ]
    },
    {
      category: "Wedding Photography",
      packages: [
        {
          name: "Essential Wedding Package",
          price: "$1,400",
          duration: "6 hours coverage",
          images: "400+ edited images",
          delivery: "Online gallery within 4 weeks",
          features: [
            "Getting ready through reception",
            "Two photographers available for additional fee",
            "High-resolution digital download",
            "Print release included",
            "Engagement session add-on available"
          ],
          popular: false
        },
        {
          name: "Complete Wedding Experience",
          price: "$2,200",
          duration: "8 hours coverage",
          images: "600+ edited images",
          delivery: "Online gallery within 4 weeks",
          features: [
            "Full day coverage",
            "Complimentary engagement session",
            "Two photographers included",
            "High-resolution digital download",
            "Print release included",
            "Wedding planning timeline assistance",
            "Payment plans available"
          ],
          popular: true
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-5xl font-serif font-bold text-stone-800">Pricing & Packages</h1>
          <div className="w-16 h-1 bg-amber-600 rounded-full mx-auto"></div>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Investment options designed to capture your most precious moments
          </p>
        </div>

        {/* Pricing Categories */}
        <div className="space-y-16">
          {pricingPackages.map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-serif font-bold text-stone-800 mb-4">{category.category}</h2>
                <div className="w-12 h-0.5 bg-amber-600 mx-auto"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.packages.map((pkg, packageIndex) => (
                  <div
                    key={packageIndex}
                    className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                      pkg.popular ? 'ring-2 ring-amber-500 scale-105' : ''
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <div className="bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-current" />
                          <span>Most Popular</span>
                        </div>
                      </div>
                    )}

                    <div className="p-8 space-y-6">
                      <div className="text-center space-y-2">
                        <h3 className="text-2xl font-bold text-stone-800">{pkg.name}</h3>
                        <div className="text-4xl font-bold text-amber-700">{pkg.price}</div>
                        <div className="text-stone-600">
                          <div>{pkg.duration}</div>
                          <div>{pkg.images}</div>
                          <div className="text-sm">{pkg.delivery}</div>
                        </div>
                      </div>

                      <ul className="space-y-3">
                        {pkg.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start space-x-3">
                            <Check className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                            <span className="text-stone-700 text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Link
                        to="/booking"
                        className={`block w-full text-center py-3 px-6 rounded-lg font-semibold transition-colors duration-200 ${
                          pkg.popular
                            ? 'bg-amber-700 text-white hover:bg-amber-800'
                            : 'bg-stone-100 text-stone-800 hover:bg-amber-50 hover:text-amber-800'
                        }`}
                      >
                        Book This Package
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Information */}
        <div className="mt-16 bg-stone-50 rounded-2xl p-8 lg:p-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-serif font-bold text-stone-800 mb-4">What's Included</h2>
              <p className="text-lg text-stone-600">
                Every session includes these professional touches to ensure you have the best experience possible
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Camera,
                  title: "Professional Editing",
                  description: "Every image is carefully edited with my signature warm, bold style"
                },
                {
                  icon: Heart,
                  title: "Personal Consultation",
                  description: "Pre-session planning to discuss locations, outfits, and your vision"
                },
                {
                  icon: Star,
                  title: "Online Gallery",
                  description: "Beautiful, private gallery for easy viewing and sharing with family"
                }
              ].map((item, index) => (
                <div key={index} className="text-center space-y-4">
                  <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                    <item.icon className="h-8 w-8 text-amber-700" />
                  </div>
                  <h3 className="text-xl font-semibold text-stone-800">{item.title}</h3>
                  <p className="text-stone-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center space-y-6">
          <h2 className="text-3xl font-serif font-bold text-stone-800">Ready to Book Your Session?</h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Let's create beautiful memories together! I can't wait to work with you and capture your special moments.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/booking"
              className="bg-amber-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-800 transition-colors duration-200"
            >
              Book Your Session
            </Link>
            <Link
              to="/contact"
              className="border-2 border-amber-700 text-amber-700 px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 hover:text-white transition-colors duration-200"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
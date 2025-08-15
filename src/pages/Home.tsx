import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Heart, Star, Award, Users, MapPin, Clock, Sparkles, Palette, Gift } from 'lucide-react';

import img from '../assets/img.jpg';  // if 'Home.tsx' is in the 'pages' folder


const Home = () => {
  const testimonials = [
    {
      name: "Sarah M.",
      text: "MacKenna made our family session so comfortable and fun. The photos are absolutely beautiful!",
      session: "Family Session",
      rating: 5,
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
    },
    {
      name: "Jessica L.",
      text: "My senior pictures turned out amazing! MacKenna captured my personality perfectly.",
      session: "Senior Portraits",
      rating: 5,
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg"
    },
    {
      name: "Mike & Emma",
      text: "Our wedding photos are everything we dreamed of and more. Thank you, MacKenna!",
      session: "Wedding Photography",
      rating: 5,
      image: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg"
    }
  ];

  const specialties = [
    {
      icon: Heart,
      title: "Family Love Stories",
      description: "Capturing the authentic connections and joyful moments that make your family unique",
      color: "from-rose-400 to-pink-600",
      bgColor: "bg-rose-50",
      iconColor: "text-rose-600"
    },
    {
      icon: Sparkles,
      title: "Magical Maternity",
      description: "Celebrating the beautiful journey of motherhood with elegant and timeless portraits",
      color: "from-purple-400 to-indigo-600",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600"
    },
    {
      icon: Award,
      title: "Senior Celebrations",
      description: "Marking this milestone with portraits that showcase your unique personality and achievements",
      color: "from-emerald-400 to-teal-600",
      bgColor: "bg-emerald-50",
      iconColor: "text-emerald-600"
    },
    {
      icon: Gift,
      title: "Wedding Dreams",
      description: "Preserving every precious moment of your special day with artistic storytelling",
      color: "from-amber-400 to-orange-600",
      bgColor: "bg-amber-50",
      iconColor: "text-amber-600"
    }
  ];

  const stats = [
    { number: "500+", label: "Happy Families", icon: Users },
    { number: "5+", label: "Years Experience", icon: Camera },
    { number: "50+", label: "Weddings Captured", icon: Heart },
    { number: "100%", label: "Client Satisfaction", icon: Star }
  ];

  const recentWork = [
    {
      title: "Golden Hour Family Magic",
      category: "Family Session",
      image: "https://images.pexels.com/photos/1648377/pexels-photo-1648377.jpeg",
      description: "A beautiful sunset session with the Johnson family"
    },
    {
      title: "Dreamy Maternity Glow",
      category: "Maternity Session",
      image: "https://images.pexels.com/photos/1556652/pexels-photo-1556652.jpeg",
      description: "Celebrating new life in the golden fields"
    },
    {
      title: "Senior Year Confidence",
      category: "Senior Portraits",
      image: "https://images.pexels.com/photos/1102341/pexels-photo-1102341.jpeg",
      description: "Capturing Emma's vibrant personality"
    },
    {
      title: "Forever Begins Today",
      category: "Wedding Photography",
      image: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg",
      description: "Sarah & Mike's perfect wedding day"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Enhanced Hero Section with Animated Background */}
      <section className="relative bg-gradient-to-br from-rose-100 via-amber-50 to-purple-100 py-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-pink-300/30 to-purple-400/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-amber-300/30 to-orange-400/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-emerald-300/20 to-teal-400/20 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 z-10">
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                  <Sparkles className="h-5 w-5 text-amber-600" />
                  <span className="text-amber-700 font-medium">Southern Indiana's Premier Photographer</span>
                </div>
                
                <h1 className="text-6xl lg:text-7xl font-serif font-bold text-stone-800 leading-tight">
                  Capturing Life's
                  <span className="bg-gradient-to-r from-amber-600 via-rose-500 to-purple-600 bg-clip-text text-transparent block italic">
                    Beautiful Moments
                  </span>
                </h1>
                <div className="flex space-x-2">
                  <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-rose-500 rounded-full"></div>
                  <div className="w-8 h-1 bg-gradient-to-r from-rose-500 to-purple-500 rounded-full"></div>
                  <div className="w-4 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"></div>
                </div>
              </div>
              
              <p className="text-xl text-stone-700 leading-relaxed">
                Hi, I'm MacKenna! I'm the passionate photographer behind Kenna Captures, based in beautiful Southern Indiana. 
                I specialize in creating <span className="font-semibold text-amber-700">warm, authentic memories</span> through 
                family, maternity, engagement, senior, and wedding photography that you'll treasure forever.
              </p>

              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/booking"
                  className="group bg-gradient-to-r from-amber-600 to-rose-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-amber-700 hover:to-rose-700 transition-all duration-300 text-center shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                >
                  <span className="flex items-center justify-center space-x-2">
                    <Camera className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                    <span>Book Your Dream Session</span>
                  </span>
                </Link>
                <Link
                  to="/portfolio"
                  className="group border-2 border-gradient bg-white text-stone-800 px-8 py-4 rounded-xl font-semibold hover:bg-gradient-to-r hover:from-amber-50 hover:to-rose-50 transition-all duration-300 text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <span className="flex items-center justify-center space-x-2">
                    <Palette className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                    <span>Explore My Portfolio</span>
                  </span>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-square bg-gradient-to-br from-amber-200 via-rose-200 to-purple-200 rounded-3xl shadow-2xl overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500">
               <img 
  src={img} 
  alt="MacKenna photographing a family session" 
  className="w-full h-full object-cover" 
/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl animate-bounce">
                <div className="flex items-center space-x-2">
                  <Camera className="h-8 w-8 text-amber-600" />
                  <div>
                    <div className="font-bold text-stone-800">MacKenna</div>
                    <div className="text-sm text-stone-600">Your Photographer</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-rose-500 to-purple-600 text-white p-4 rounded-2xl shadow-xl">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-6 w-6" />
                  <div>
                    <div className="font-semibold">Southern Indiana</div>
                    <div className="text-sm opacity-90">Serving 30+ Mile Radius</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Creative Section: Photography Specialties with Interactive Cards */}
      <section className="py-20 bg-gradient-to-br from-stone-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-16">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-100 to-rose-100 px-6 py-3 rounded-full">
              <Sparkles className="h-5 w-5 text-amber-600" />
              <span className="text-amber-700 font-semibold">My Specialties</span>
            </div>
            <h2 className="text-5xl font-serif font-bold bg-gradient-to-r from-stone-800 via-amber-700 to-rose-700 bg-clip-text text-transparent">
              What I Love to Capture
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              Every session is a unique story waiting to be told. Here's what makes my heart sing behind the camera.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialties.map((specialty, index) => (
              <div key={index} className="group relative">
                <div className={`${specialty.bgColor} rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 cursor-pointer overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl"></div>
                  
                  <div className={`w-16 h-16 ${specialty.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <specialty.icon className={`h-8 w-8 ${specialty.iconColor}`} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-stone-800 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-amber-600 group-hover:to-rose-600 group-hover:bg-clip-text transition-all duration-300">
                    {specialty.title}
                  </h3>
                  
                  <p className="text-stone-600 leading-relaxed group-hover:text-stone-700 transition-colors duration-300">
                    {specialty.description}
                  </p>
                  
                  <div className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <Link 
                      to="/portfolio" 
                      className={`inline-flex items-center space-x-2 text-sm font-semibold ${specialty.iconColor} hover:underline`}
                    >
                      <span>View Gallery</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Creative Section: Stats Counter with Animated Numbers */}
      <section className="py-16 bg-gradient-to-r from-amber-600 via-rose-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/90 via-rose-600/90 to-purple-600/90"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-white mb-4">
              Trusted by Families Across Southern Indiana
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              These numbers tell the story of countless beautiful moments captured and memories preserved
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/30 transition-all duration-300 transform hover:scale-105">
                  <stat.icon className="h-12 w-12 text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-4xl lg:text-5xl font-bold text-white mb-2 group-hover:text-yellow-200 transition-colors duration-300">
                    {stat.number}
                  </div>
                  <div className="text-white/90 font-medium text-lg">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Recent Work Section with Hover Effects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-16">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-3 rounded-full">
              <Camera className="h-5 w-5 text-purple-600" />
              <span className="text-purple-700 font-semibold">Recent Work</span>
            </div>
            <h2 className="text-5xl font-serif font-bold bg-gradient-to-r from-stone-800 via-purple-700 to-pink-700 bg-clip-text text-transparent">
              Latest Captured Moments
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              Take a peek at some of my most recent sessions and see the magic we create together
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {recentWork.map((work, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={work.image} 
                      alt={work.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium mb-3">
                        {work.category}
                      </div>
                      <h3 className="text-xl font-bold mb-2">{work.title}</h3>
                      <p className="text-white/90 text-sm">{work.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/portfolio"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <Palette className="h-5 w-5" />
              <span>View Complete Portfolio</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials with Photos */}
      <section className="py-20 bg-gradient-to-br from-stone-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-16">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-100 to-teal-100 px-6 py-3 rounded-full">
              <Heart className="h-5 w-5 text-emerald-600" />
              <span className="text-emerald-700 font-semibold">Client Love</span>
            </div>
            <h2 className="text-5xl font-serif font-bold bg-gradient-to-r from-stone-800 via-emerald-700 to-teal-700 bg-clip-text text-transparent">
              What Families Are Saying
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              Nothing makes me happier than hearing how much my clients love their photos and experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-200/30 to-rose-200/30 rounded-full -translate-y-16 translate-x-16"></div>
                  
                  <div className="relative">
                    <div className="flex items-center space-x-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    
                    <p className="text-stone-700 mb-6 italic text-lg leading-relaxed">
                      "{testimonial.text}"
                    </p>
                    
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden shadow-lg">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-bold text-stone-800">{testimonial.name}</div>
                        <div className="text-sm text-stone-600">{testimonial.session}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Creative Section: Behind the Scenes */}
      <section className="py-20 bg-gradient-to-r from-indigo-100 via-purple-50 to-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                  <Sparkles className="h-5 w-5 text-indigo-600" />
                  <span className="text-indigo-700 font-medium">Behind the Magic</span>
                </div>
                
                <h2 className="text-5xl font-serif font-bold bg-gradient-to-r from-stone-800 via-indigo-700 to-purple-700 bg-clip-text text-transparent">
                  More Than Just Photos
                </h2>
                
                <p className="text-xl text-stone-700 leading-relaxed">
                  Every session is an experience designed to bring out your authentic self. From the moment we start planning 
                  to the final gallery delivery, I'm dedicated to making this journey as special as the memories we create.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  <Clock className="h-8 w-8 text-indigo-600 mb-4" />
                  <h3 className="font-bold text-stone-800 mb-2">Pre-Session Planning</h3>
                  <p className="text-stone-600 text-sm">Detailed consultation to plan outfits, locations, and your vision</p>
                </div>
                
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  <Heart className="h-8 w-8 text-rose-600 mb-4" />
                  <h3 className="font-bold text-stone-800 mb-2">Comfortable Experience</h3>
                  <p className="text-stone-600 text-sm">Relaxed atmosphere where your personality naturally shines</p>
                </div>
              </div>

              <Link
                to="/about"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <span>Learn More About Me</span>
                <span>→</span>
              </Link>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-square bg-gradient-to-br from-indigo-200 to-purple-200 rounded-2xl overflow-hidden shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-500">
                    <img 
                      src="https://images.pexels.com/photos/1375849/pexels-photo-1375849.jpeg" 
                      alt="Behind the scenes"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-video bg-gradient-to-br from-pink-200 to-rose-200 rounded-2xl overflow-hidden shadow-lg transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                    <img 
                      src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg" 
                      alt="Camera equipment"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="aspect-video bg-gradient-to-br from-purple-200 to-indigo-200 rounded-2xl overflow-hidden shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-500">
                    <img 
                      src="https://images.pexels.com/photos/1648377/pexels-photo-1648377.jpeg" 
                      alt="Family session"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square bg-gradient-to-br from-rose-200 to-pink-200 rounded-2xl overflow-hidden shadow-lg transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                    <img 
                      src="https://images.pexels.com/photos/1102341/pexels-photo-1102341.jpeg" 
                      alt="Portrait session"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Call to Action with Multiple Options */}
      <section className="py-20 bg-gradient-to-br from-amber-600 via-rose-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-amber-600/80 via-rose-600/80 to-purple-600/80"></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <Sparkles className="h-5 w-5 text-white" />
                <span className="text-white font-medium">Ready to Create Magic?</span>
              </div>
              
              <h2 className="text-5xl lg:text-6xl font-serif font-bold text-white leading-tight">
                Let's Capture Your
                <span className="block italic text-yellow-200">Beautiful Story</span>
              </h2>
              
              <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
                Every family has a unique story to tell. Let me help you preserve these precious moments 
                with photographs that will become treasured family heirlooms for generations to come.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                to="/booking"
                className="group bg-white text-stone-800 px-8 py-4 rounded-xl font-bold hover:bg-yellow-50 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center space-x-2"
              >
                <Heart className="h-6 w-6 text-rose-600 group-hover:scale-110 transition-transform duration-300" />
                <span>Book Your Dream Session</span>
              </Link>
              
              <Link
                to="/portfolio"
                className="group border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-stone-800 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center space-x-2"
              >
                <Camera className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                <span>View My Portfolio</span>
              </Link>
              
              <Link
                to="/contact"
                className="group bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center space-x-2"
              >
                <span>Let's Chat</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
            </div>

            <div className="pt-8 border-t border-white/20">
              <p className="text-white/80 text-lg">
                <span className="font-semibold">Free consultation included</span> • Payment plans available • 
                <span className="font-semibold"> 100% satisfaction guaranteed</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
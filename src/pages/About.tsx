import React from 'react';
import { Heart, Camera, Users, Star, Sparkles, Award, Coffee, Music } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-rose-100 to-purple-100 px-6 py-3 rounded-full">
            <Heart className="h-5 w-5 text-rose-600" />
            <span className="text-rose-700 font-semibold">Get to Know Me</span>
          </div>
          <h1 className="text-6xl font-serif font-bold bg-gradient-to-r from-stone-800 via-rose-700 to-purple-700 bg-clip-text text-transparent">
            About MacKenna
          </h1>
          <div className="flex justify-center space-x-2">
            <div className="w-16 h-1 bg-gradient-to-r from-rose-500 to-purple-500 rounded-full"></div>
            <div className="w-8 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"></div>
            <div className="w-4 h-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full"></div>
          </div>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
            The heart and soul behind Kenna Captures Photography
          </p>
        </div>

        {/* Main About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <div className="space-y-6">
            <div className="relative aspect-square bg-gradient-to-br from-rose-200 via-purple-200 to-indigo-200 rounded-3xl shadow-2xl overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg" 
                alt="MacKenna with her camera"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full flex items-center justify-center">
                      <Camera className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-stone-800">MacKenna</div>
                      <div className="text-sm text-stone-600">Your Photographer & Friend</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:py-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <Sparkles className="h-8 w-8 text-rose-600" />
                <h2 className="text-4xl font-serif font-bold bg-gradient-to-r from-stone-800 to-rose-700 bg-clip-text text-transparent">
                  Hi, I'm MacKenna!
                </h2>
              </div>
              <p className="text-lg text-stone-700 leading-relaxed">
                Welcome to my world of photography! I'm a Southern Indiana-based photographer who believes 
                that every moment has a story worth telling. My journey in photography began as a passion 
                project, but it quickly grew into something much more meaningful – a way to preserve the 
                precious memories that make life beautiful.
              </p>
              
              <p className="text-lg text-stone-700 leading-relaxed">
                When I'm not behind the camera, you'll find me spending time with my daughter and our 
                beloved fur babies. I have a weakness for Mexican food (who doesn't?), love getting 
                lost in reality TV shows, and believe that laughter truly is the best medicine.
              </p>

              <p className="text-lg text-stone-700 leading-relaxed">
                What sets my work apart is my editing style – I love bold and warm tones that bring 
                out the natural beauty in every shot. But more importantly, I'm passionate about 
                making every photoshoot a comfortable, fun experience where your authentic self 
                can shine through.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-rose-50 to-purple-50 p-6 rounded-2xl text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <Camera className="h-10 w-10 text-rose-600 mx-auto mb-3" />
                <div className="font-semibold text-stone-800">5+ Years</div>
                <div className="text-sm text-stone-600">Photography Experience</div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-2xl text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <Users className="h-10 w-10 text-purple-600 mx-auto mb-3" />
                <div className="font-semibold text-stone-800">200+ Families</div>
                <div className="text-sm text-stone-600">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>

        {/* Photography Philosophy */}
        <div className="bg-gradient-to-br from-rose-50 via-purple-50 to-indigo-50 rounded-3xl p-8 lg:p-12 mb-20 shadow-xl">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Heart className="h-8 w-8 text-rose-600" />
              <h2 className="text-4xl font-serif font-bold bg-gradient-to-r from-stone-800 to-purple-700 bg-clip-text text-transparent">
                My Photography Philosophy
              </h2>
            </div>
            <p className="text-lg text-stone-700 leading-relaxed">
              I believe that the best photographs happen when you feel completely at ease. That's why 
              I take the time to get to know you and your family before we even start shooting. Whether 
              it's playing games with your kids to get those genuine smiles, or creating a relaxed 
              atmosphere for couples, my goal is always to capture the real you – not just posed perfection.
            </p>
          </div>
        </div>

        {/* What I Love */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {[
            {
              icon: Heart,
              title: "Children & Pets",
              description: "Nothing makes me happier than working with little ones and furry friends. Their authentic joy is infectious!",
              color: "from-rose-400 to-pink-600",
              bgColor: "from-rose-50 to-pink-50"
            },
            {
              icon: Star,
              title: "Authentic Moments",
              description: "I specialize in capturing those in-between moments – the real laughs, gentle touches, and loving glances.",
              color: "from-amber-400 to-orange-600",
              bgColor: "from-amber-50 to-orange-50"
            },
            {
              icon: Camera,
              title: "Bold & Warm Editing",
              description: "My signature style features rich, warm tones that make every photo feel like a cozy hug.",
              color: "from-purple-400 to-indigo-600",
              bgColor: "from-purple-50 to-indigo-50"
            },
            {
              icon: Users,
              title: "Building Connections",
              description: "Every client becomes part of the Kenna Captures family. I love building lasting relationships through photography.",
              color: "from-emerald-400 to-teal-600",
              bgColor: "from-emerald-50 to-teal-50"
            }
          ].map((item, index) => (
            <div key={index} className="group text-center space-y-6">
              <div className={`bg-gradient-to-br ${item.bgColor} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110 group-hover:-translate-y-2`}>
                <item.icon className={`h-10 w-10 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`} />
              </div>
              <h3 className="text-2xl font-bold text-stone-800 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-rose-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                {item.title}
              </h3>
              <p className="text-stone-600 leading-relaxed group-hover:text-stone-700 transition-colors duration-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Personal Touch */}
        <div className="bg-gradient-to-br from-rose-50 via-purple-50 to-indigo-50 rounded-3xl p-8 lg:p-12 shadow-xl">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <Coffee className="h-8 w-8 text-amber-600" />
                <h2 className="text-4xl font-serif font-bold bg-gradient-to-r from-stone-800 to-amber-700 bg-clip-text text-transparent">
                  A Little More About Me
                </h2>
                <Music className="h-8 w-8 text-purple-600" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-2 mb-4">
                  <Heart className="h-6 w-6 text-rose-600" />
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
                    When I'm Not Photographing
                  </h3>
                </div>
                <ul className="space-y-3 text-stone-700">
                  <li>• Exploring Southern Indiana with my daughter</li>
                  <li>• Cuddling with our rescue dogs</li>
                  <li>• Trying new Mexican restaurants (always taking recommendations!)</li>
                  <li>• Binge-watching the latest reality TV drama</li>
                  <li>• Planning our next family adventure</li>
                </ul>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-2 mb-4">
                  <Award className="h-6 w-6 text-purple-600" />
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    My Favorite Sessions
                  </h3>
                </div>
                <ul className="space-y-3 text-stone-700">
                  <li>• Golden hour family sessions in open fields</li>
                  <li>• Intimate in-home newborn sessions</li>
                  <li>• Playful sessions with pets included</li>
                  <li>• Candid moments during wedding receptions</li>
                  <li>• Senior sessions where personalities shine</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
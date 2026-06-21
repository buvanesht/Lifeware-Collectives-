import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockDonors } from '../data/mockDonors';

const HomePage = () => {
  const [lifewareData, setLifewareData] = useState(mockDonors);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [bloodGroupFilter, setBloodGroupFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');

  // Filter donors based on search criteria
  const filteredDonors = lifewareData.filter(donor => {
    const matchesSearch = !searchQuery || 
      donor.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donor.location?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesBloodGroup = !bloodGroupFilter || 
      donor.blood_group === bloodGroupFilter;
    
    const matchesLocation = !locationFilter || 
      donor.location?.toLowerCase().includes(locationFilter.toLowerCase());
    
    return matchesSearch && matchesBloodGroup && matchesLocation;
  });

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 relative before:content-[''] before:absolute before:inset-0 before:bg-gradient-radial before:from-primary-500/10 before:via-transparent before:to-transparent before:pointer-events-none">
      {/* Hero Section */}
      <section className="flex items-center min-h-[80vh] px-8 py-16 bg-primary-gradient text-white relative overflow-hidden before:content-[''] before:absolute before:inset-0 before:bg-gradient-radial before:from-white/10 before:via-transparent before:to-transparent before:pointer-events-none">
        <div className="flex-1 max-w-2xl z-10 relative">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-8 leading-tight animate-[fadeInUp_1s_ease-out] drop-shadow-sm">
            Welcome to <span className="bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gradient-to-r after:from-yellow-400 after:to-yellow-300 after:rounded-sm">Lifeware Collective</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed opacity-95 animate-[fadeInUp_1s_ease-out_0.2s_both] font-normal">
            Your comprehensive platform for Thalassemia support, donor search, and AI-powered health guidance.
            Together, we're building a stronger, healthier community.
          </p>
          
          {/* Live Donor Stats */}
          <div className="mb-12 animate-[fadeInUp_1s_ease-out_0.3s_both]">
            <div className="inline-flex items-center gap-6 bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl px-8 py-6 shadow-[0_8px_32px_rgba(0,0,0,0.1)] transition-all duration-300 hover:translate-y-[-2px] hover:bg-white/20 hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)]">
              <div className="text-3xl drop-shadow-md">🩸</div>
              <div className="flex flex-col gap-2">
                <div className="text-2xl font-extrabold text-yellow-400 drop-shadow-md">
                  {loading ? (
                    <div className="flex gap-1 items-center">
                      <span className="w-2 h-2 rounded-full bg-yellow-400 animate-bounce"></span>
                      <span className="w-2 h-2 rounded-full bg-yellow-400 animate-bounce [animation-delay:0.1s]"></span>
                      <span className="w-2 h-2 rounded-full bg-yellow-400 animate-bounce [animation-delay:0.2s]"></span>
                    </div>
                  ) : (
                    `25+`
                  )}
                </div>
                <div className="text-sm opacity-90 font-medium">Currently registered donors</div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-6 animate-[fadeInUp_1s_ease-out_0.4s_both]">
            <Link to="/donors" className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-white bg-secondary-gradient shadow-md transition-all duration-300 hover:translate-y-[-2px] hover:scale-105 hover:shadow-lg hover:shadow-secondary-500/30 active:translate-y-0 active:scale-95 relative overflow-hidden before:content-[''] before:absolute before:top-0 before:left-[-100%] before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-all before:duration-500 hover:before:left-[100%] min-h-[48px]">
              <span className="mr-2">🔍</span>
              Find Donors
            </Link>
            <Link to="/register-donor" className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-white bg-secondary-gradient shadow-md transition-all duration-300 hover:translate-y-[-2px] hover:scale-105 hover:shadow-lg hover:shadow-secondary-500/30 active:translate-y-0 active:scale-95 relative overflow-hidden before:content-[''] before:absolute before:top-0 before:left-[-100%] before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-all before:duration-500 hover:before:left-[100%] min-h-[48px]">
              <span className="mr-2">❤️</span>
              Become a Donor
            </Link>
            <Link to="/chatbot" className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-white bg-primary-gradient shadow-md transition-all duration-300 hover:translate-y-[-2px] hover:scale-105 hover:shadow-lg hover:shadow-primary-500/30 active:translate-y-0 active:scale-95 relative overflow-hidden before:content-[''] before:absolute before:top-0 before:left-[-100%] before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-all before:duration-500 hover:before:left-[100%] min-h-[48px]">
              <span className="mr-2">🤖</span>
              Lifelaa
            </Link>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center z-10 relative">
          <div className="relative w-80 h-80 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/20 to-white/10 animate-pulse"></div>
            <div className="text-8xl animate-heartbeat filter drop-shadow-lg">❤️</div>
          </div>
        </div>
      </section>

      {/* Donor List Section */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 bg-primary-gradient bg-clip-text text-transparent">Featured Donors</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Preview of our registered donors. Visit the donors page to see all available donors.
            </p>
            <Link to="/donors" className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-white bg-primary-gradient shadow-md transition-all duration-300 hover:translate-y-[-2px] hover:scale-105 hover:shadow-lg hover:shadow-primary-500/30 active:translate-y-0 active:scale-95 relative overflow-hidden before:content-[''] before:absolute before:top-0 before:left-[-100%] before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-all before:duration-500 hover:before:left-[100%] min-h-[48px]">
              View All Donors
            </Link>
          </div>

           
          {/* Donor Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockDonors.slice(0, 3).map((donor) => (
              <div key={donor.id} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl group">
                <div className="flex flex-col items-center mb-6">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-primary-gradient flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {donor.full_name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'D'}
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-xs px-3 py-1 rounded-full font-medium shadow-lg">
                      🟢 {donor.availability || 'Available'}
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">{donor.full_name}</h3>
                  <div className="space-y-3 text-gray-600">
                    <span className="inline-block bg-red-100 text-red-800 px-4 py-2 rounded-full font-semibold text-sm">{donor.blood_type}</span>
                    <div className="flex items-center justify-center text-sm">
                      <span>📍 {donor.location}</span>
                    </div>
                    {donor.age && (
                      <div className="text-sm text-gray-500">
                        Age: {donor.age}
                      </div>
                    )}
                    {donor.last_donation_date && (
                      <div className="text-sm text-gray-500">
                        Last donation: {new Date(donor.last_donation_date).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </div>
                <div className="mt-6">
                  <button className="w-full bg-transparent border-2 border-primary-500 text-primary-500 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:bg-primary-500 hover:text-white hover:translate-y-[-2px] hover:scale-105 hover:shadow-lg hover:shadow-primary-500/30 active:translate-y-0 active:scale-95">
                    📞 Contact
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-bold text-center mb-16 bg-primary-gradient bg-clip-text text-transparent">How We Help</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl text-center group">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">🔍</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Donor Search</h3>
              <p className="text-gray-600">Find compatible blood donors quickly and efficiently with our advanced matching system.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl text-center group">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">🤖</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">AI Health Assistant</h3>
              <p className="text-gray-600">Get personalized health guidance and support through our intelligent chatbot.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl text-center group">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">👥</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Community Support</h3>
              <p className="text-gray-600">Connect with others facing similar challenges and share experiences.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl text-center group">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">📚</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Educational Resources</h3>
              <p className="text-gray-600">Access comprehensive information about Thalassemia and treatment options.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-primary-gradient text-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl font-extrabold mb-2 text-yellow-400 drop-shadow-md group-hover:scale-110 transition-transform duration-300">{lifewareData.length}+</div>
              <div className="text-lg opacity-90 font-medium">Donors Registered</div>
            </div>
            <div className="group">
              <div className="text-4xl font-extrabold mb-2 text-yellow-400 drop-shadow-md group-hover:scale-110 transition-transform duration-300">5,000+</div>
              <div className="text-lg opacity-90 font-medium">Lives Saved</div>
            </div>
            <div className="group">
              <div className="text-4xl font-extrabold mb-2 text-yellow-400 drop-shadow-md group-hover:scale-110 transition-transform duration-300">24/7</div>
              <div className="text-lg opacity-90 font-medium">AI Support</div>
            </div>
            <div className="group">
              <div className="text-4xl font-extrabold mb-2 text-yellow-400 drop-shadow-md group-hover:scale-110 transition-transform duration-300">50+</div>
              <div className="text-lg opacity-90 font-medium">Cities Covered</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-4xl font-bold mb-8 bg-primary-gradient bg-clip-text text-transparent">About Thalassemia</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Thalassemia is a genetic blood disorder that affects the body's ability to produce hemoglobin. 
                Our platform is dedicated to supporting individuals and families affected by this condition, 
                providing them with the resources and connections they need to lead healthier lives.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Through our innovative donor matching system and AI-powered health assistant, 
                we're making it easier than ever to find the support you need when you need it most.
              </p>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <div className="relative w-80 h-80 flex items-center justify-center">
                <div className="text-9xl animate-pulse drop-shadow-lg">🧬</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary-gradient text-white text-center">
        <div className="max-w-4xl mx-auto px-8">
          <h2 className="text-4xl font-bold mb-6">Ready to Make a Difference?</h2>
          <p className="text-xl mb-12 opacity-95">Join our community of lifesavers and help those in need.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/register-donor" className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-white bg-white/20 backdrop-blur-md border border-white/30 shadow-lg transition-all duration-300 hover:translate-y-[-2px] hover:scale-105 hover:bg-white/30 hover:shadow-xl active:translate-y-0 active:scale-95 relative overflow-hidden before:content-[''] before:absolute before:top-0 before:left-[-100%] before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-all before:duration-500 hover:before:left-[100%] min-h-[48px]">
              Register as Donor
            </Link>
            <Link to="/donors" className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-white bg-white/20 backdrop-blur-md border border-white/30 shadow-lg transition-all duration-300 hover:translate-y-[-2px] hover:scale-105 hover:bg-white/30 hover:shadow-xl active:translate-y-0 active:scale-95 relative overflow-hidden before:content-[''] before:absolute before:top-0 before:left-[-100%] before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-all before:duration-500 hover:before:left-[100%] min-h-[48px]">
              Find Donors
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-800 text-white text-center">
        <div className="max-w-7xl mx-auto px-8">
          <p className="text-gray-400">&copy; 2025 Lifeware Collective.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
import React, { useState, useEffect } from 'react';
import { mockDonors } from '../data/mockDonors';

const DonorSearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [location, setLocation] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [donors, setDonors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [donorForm, setDonorForm] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    bloodGroup: '',
    location: '',
    lastDonated: ''
  });

  // Load mock donors on component mount
  useEffect(() => {
    loadMockDonors();
  }, []);

  const loadMockDonors = () => {
    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
      setDonors(mockDonors);
      setIsLoading(false);
    }, 1000);
  };

  // Filter donors based on blood group and location
  const filteredDonors = donors.filter(donor => {
    const matchesBloodGroup = !bloodGroup || donor.blood_type === bloodGroup;
    const matchesLocation = !location || 
      donor.location.toLowerCase().includes(location.toLowerCase());
    
    return matchesBloodGroup && matchesLocation;
  });

  const handleSearch = (e) => {
    e.preventDefault();
    // The filtering is already handled by the useEffect hook
  };

  const handleRegister = (e) => {
    e.preventDefault();
    
    // Create new donor object
    const newDonor = {
      id: donors.length + 1,
      full_name: donorForm.name,
      blood_type: donorForm.bloodGroup,
      age: parseInt(donorForm.age) || null,
      location: donorForm.location,
      email: donorForm.email || null,
      contact: donorForm.phoneNumber || null,
      last_donation_date: donorForm.lastDonated || null,
      availability: 'Available'
    };

    // Add new donor to the list
    setDonors([...donors, newDonor]);
    
    // Reset form and close modal
    setIsRegistering(false);
    setDonorForm({
      name: '',
      email: '',
      phoneNumber: '',
      bloodGroup: '',
      location: '',
      lastDonated: ''
    });
    
    // Show success message
    alert('Donor registered successfully!');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDonorForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200">
      <div className="max-w-7xl mx-auto px-8">
        <header className="py-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-extrabold mb-6 bg-primary-gradient bg-clip-text text-transparent">Find Blood Donors</h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Connect with verified blood donors in your area. Our platform makes it easy to find 
              compatible donors when you need them most.
            </p>
          </div>
        </header>

        <section className="mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <h2 className="text-3xl font-bold mb-8 text-center bg-primary-gradient bg-clip-text text-transparent">Search for Donors</h2>
            <form onSubmit={handleSearch} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="bloodGroup" className="block text-lg font-medium text-gray-700">Blood Group</label>
                  <select
                    id="bloodGroup"
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 text-gray-700 bg-white"
                  >
                    <option value="">All Blood Groups</option>
                    {bloodGroups.map(group => (
                      <option key={group} value={group}>{group}</option>
                    ))}
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="location" className="block text-lg font-medium text-gray-700">Location</label>
                  <input
                    type="text"
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter city or state..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 text-gray-700 bg-white"
                  />
                </div>
              </div>
            </form>
          </div>
        </section>

        <section className="mb-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <h3 className="text-3xl font-bold text-gray-800">Available Donors ({filteredDonors.length})</h3>
            <button 
              onClick={() => setIsRegistering(true)}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold text-white bg-secondary-gradient shadow-md transition-all duration-300 hover:translate-y-[-2px] hover:scale-105 hover:shadow-lg hover:shadow-secondary-500/30 active:translate-y-0 active:scale-95"
            >
              ➕ Register as Donor
            </button>
          </div>
          
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
              <div className="text-center text-gray-600">Loading donors...</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredDonors.length > 0 ? (
                (bloodGroup || location ? filteredDonors : filteredDonors.slice(0, 8)).map(donor => (
                  <div key={donor.id} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl group">
                    <div className="flex flex-col items-center mb-6">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full bg-primary-gradient flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                          {donor.full_name?.split(' ').map(n => n[0]).join('') || 'D'}
                        </div>
                        <div className="absolute -bottom-1 -right-1 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium shadow-lg">
                          🟢 {donor.availability || 'Available'}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center mb-6">
                      <h3 className="text-lg font-bold text-gray-800 mb-3">{donor.full_name || 'Anonymous Donor'}</h3>
                      <div className="space-y-2">
                        <span className="inline-block bg-red-100 text-red-800 px-3 py-1 rounded-full font-semibold text-sm">{donor.blood_type}</span>
                        <div className="text-sm text-gray-600">📍 {donor.location}</div>
                        {donor.age && <div className="text-sm text-gray-500">Age: {donor.age}</div>}
                        {donor.last_donation_date && (
                          <div className="text-xs text-gray-500">
                            Last donation: {new Date(donor.last_donation_date).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => window.location.href = `tel:${donor.contact}`}
                        className="flex-1 bg-primary-gradient text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg text-sm"
                      >
                        📞 Call
                      </button>
                      <button 
                        onClick={() => window.location.href = `mailto:${donor.email}`}
                        className="flex-1 bg-secondary-gradient text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg text-sm"
                      >
                        ✉️ Email
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-20">
                  <div className="text-6xl mb-6">🔍</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">No donors found</h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    {searchQuery || bloodGroup || location 
                      ? 'Try adjusting your search criteria or register as a donor to help others.'
                      : 'No donors are currently registered. Be the first to register and help save lives!'
                    }
                  </p>
                </div>
              )}
              {!bloodGroup && !location && filteredDonors.length > 8 && (
                <div className="col-span-full text-center py-8">
                  <button 
                    onClick={() => setSearchQuery('')} 
                    className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-white bg-primary-gradient shadow-md transition-all duration-300 hover:translate-y-[-2px] hover:scale-105 hover:shadow-lg hover:shadow-primary-500/30 active:translate-y-0 active:scale-95"
                  >
                    Browse All Donors
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Modal for donor registration */}
        {isRegistering && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setIsRegistering(false)}>
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="flex justify-between items-center p-8 border-b border-gray-200">
                <h2 className="text-3xl font-bold bg-primary-gradient bg-clip-text text-transparent">Register as a Donor</h2>
                <button 
                  onClick={() => setIsRegistering(false)}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-200 text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              <form onSubmit={handleRegister} className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-lg font-medium text-gray-700">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={donorForm.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-lg font-medium text-gray-700">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={donorForm.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="phoneNumber" className="block text-lg font-medium text-gray-700">Phone Number *</label>
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={donorForm.phoneNumber}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="donorBloodGroup" className="block text-lg font-medium text-gray-700">Blood Group *</label>
                    <select
                      id="donorBloodGroup"
                      name="bloodGroup"
                      value={donorForm.bloodGroup}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                    >
                      <option value="">Select Blood Group</option>
                      {bloodGroups.map(group => (
                        <option key={group} value={group}>{group}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="donorLocation" className="block text-lg font-medium text-gray-700">Location *</label>
                    <input
                      type="text"
                      id="donorLocation"
                      name="location"
                      value={donorForm.location}
                      onChange={handleInputChange}
                      placeholder="City, State"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="lastDonated" className="block text-lg font-medium text-gray-700">Last Donation Date</label>
                    <input
                      type="date"
                      id="lastDonated"
                      name="lastDonated"
                      value={donorForm.lastDonated}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                    />
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-gray-200 mt-8">
                  <button type="button" onClick={() => setIsRegistering(false)} className="flex-1 bg-transparent border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:bg-gray-50 hover:border-gray-400">
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 bg-primary-gradient text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg hover:shadow-primary-500/30">
                    Register as Donor
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DonorSearchPage;

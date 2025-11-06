import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, CreditCard, Phone, Mail, Users, Calendar, CheckCircle, Flower2 } from 'lucide-react';

function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    collegeId: '',
    mobile: '',
    email: '',
    gender: 'Female',
    dob: ''
  });
  const [registered, setRegistered] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setRegistered(true);
    setTimeout(() => setRegistered(false), 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-animated flex items-center justify-center p-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/95 backdrop-blur-lg p-8 md:p-10 rounded-2xl shadow-2xl w-full max-w-2xl border border-purple-200 relative overflow-hidden"
      >
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-lotus-purple-200 to-lotus-pink-200 rounded-full blur-3xl opacity-20 -z-0"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-bright-yellow-200 to-lotus-pink-200 rounded-full blur-3xl opacity-20 -z-0"></div>

        <div className="relative z-10">
          {/* Header */}
          <motion.div 
            className="text-center mb-8"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-lotus-purple-600 to-lotus-pink-500 rounded-full mb-3 animate-float">
              <Flower2 className="text-white" size={32} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-lotus-purple-700 to-lotus-pink-600 bg-clip-text text-transparent">
              Join Mahotsav
            </h2>
            <p className="text-gray-600 text-sm mt-2">Create your account and be part of eternal harmony</p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="inline mr-2" size={16} />
                  Full Name
                </label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300"
                  required
                />
              </motion.div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <CreditCard className="inline mr-2" size={16} />
                  College ID
                </label>
                <input
                  name="collegeId"
                  value={formData.collegeId}
                  onChange={handleChange}
                  type="text"
                  placeholder="College ID Number"
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300"
                  required
                />
              </motion.div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Phone className="inline mr-2" size={16} />
                  Mobile Number
                </label>
                <input
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  type="tel"
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300"
                  required
                />
              </motion.div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Mail className="inline mr-2" size={16} />
                  Email ID
                </label>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300"
                  required
                />
              </motion.div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Users className="inline mr-2" size={16} />
                  Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300 bg-white"
                  required
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Others">Others</option>
                </select>
              </motion.div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline mr-2" size={16} />
                  Date of Birth
                </label>
                <input
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  type="date"
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300"
                  required
                />
              </motion.div>
            </div>

            <motion.button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-lotus-pink-500 to-lotus-pink-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 mt-6 relative overflow-hidden group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <span className="relative z-10 flex items-center justify-center">
                <CheckCircle className="mr-2" size={20} />
                Register for Mahotsav
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-lotus-pink-600 to-lotus-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.button>
          </form>

          <AnimatePresence>
            {registered && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-6 p-4 bg-green-50 border-2 border-green-400 rounded-lg flex items-center space-x-3"
              >
                <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                <div>
                  <p className="text-green-800 font-semibold">Registration Successful!</p>
                  <p className="text-green-700 text-sm">Check your email for your Mahotsav ID (MH-ID).</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            className="mt-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <p className="text-gray-600 text-sm">
              Already have an account?{' '}
              <Link 
                to="/" 
                className="text-lotus-purple-600 font-semibold hover:text-lotus-pink-600 transition-colors duration-300 hover:underline"
              >
                Login here
              </Link>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default Signup;

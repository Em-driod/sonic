import { useState } from 'react';
import { Music, Upload, BarChart3, DollarSign, Users, Clock, TrendingUp, Sparkles, Zap, Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const [stats] = useState({
    totalReleases: 12,
    totalStreams: '1.2M',
    totalRevenue: '₦2,055,150',
    monthlyGrowth: '+23%'
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const [recentReleases] = useState([
    { id: 1, title: 'Summer Vibes', artist: 'Your Name', status: 'Live', streams: '45.2K' },
    { id: 2, title: 'Night Drive', artist: 'Your Name', status: 'Processing', streams: '-' },
    { id: 3, title: 'Acoustic Sessions', artist: 'Your Name', status: 'Live', streams: '12.8K' },
  ]);

  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
          animate={{
            x: [0, -50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 bg-white shadow-sm border-b backdrop-blur-sm bg-white/90"
      >
        <div className="px-6 py-4">
          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl font-bold text-gray-900"
          >
            Dashboard
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-600"
          >
            Welcome back! Here's what's happening with your music.
          </motion.p>
        </div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 p-6"
      >
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Releases', value: stats.totalReleases, icon: Music, color: 'from-purple-500 to-purple-600', change: null },
            { label: 'Total Streams', value: stats.totalStreams, icon: Users, color: 'from-blue-500 to-blue-600', change: null },
            { label: 'Total Revenue', value: stats.totalRevenue, icon: DollarSign, color: 'from-green-500 to-green-600', change: null },
            { label: 'Monthly Growth', value: stats.monthlyGrowth, icon: TrendingUp, color: 'from-orange-500 to-orange-600', change: '+23%' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
              }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                  <motion.p 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="text-2xl font-bold text-gray-900"
                  >
                    {stat.value}
                  </motion.p>
                </div>
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center`}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </motion.div>
              </div>
              {stat.change && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="flex items-center text-green-600 text-sm font-medium"
                >
                  <TrendingUp className="w-4 h-4 mr-1" />
                  {stat.change} from last month
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Recent Releases */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-sm border mb-8"
        >
          <div className="p-6 border-b">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-lg font-semibold text-gray-900"
            >
              Recent <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Releases</span>
            </motion.h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Artist
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Streams
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentReleases.map((release, index) => (
                  <motion.tr
                    key={release.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ backgroundColor: '#f9fafb' }}
                    className="transition-colors duration-200"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {release.title}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {release.artist}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <motion.span 
                        whileHover={{ scale: 1.05 }}
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full cursor-pointer ${
                          release.status === 'Live' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {release.status}
                      </motion.span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {release.streams}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-purple-600 hover:text-purple-900 font-medium"
                      >
                        View Analytics
                      </motion.button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            { icon: Upload, title: 'New Release', desc: 'Upload your music', color: 'from-purple-600 to-pink-600', textColor: 'text-white' },
            { icon: BarChart3, title: 'Analytics', desc: 'View detailed stats', color: 'from-gray-50 to-gray-100', textColor: 'text-gray-700', border: true },
            { icon: DollarSign, title: 'Revenue', desc: 'Track earnings', color: 'from-gray-50 to-gray-100', textColor: 'text-gray-700', border: true }
          ].map((action, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: action.border ? '0 10px 30px rgba(0,0,0,0.1)' : '0 20px 40px rgba(147, 51, 234, 0.3)'
              }}
              whileTap={{ scale: 0.98 }}
              className={`rounded-xl p-6 transition-all duration-300 flex items-center space-x-4 ${
                action.border ? 'bg-white border-2 border-gray-200 hover:border-purple-300' : ''
              } ${!action.border ? `bg-gradient-to-r ${action.color}` : ''}`}
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <action.icon className={`w-8 h-8 ${action.textColor}`} />
              </motion.div>
              <div className="text-left">
                <h3 className={`font-semibold ${action.textColor}`}>{action.title}</h3>
                <p className={`${action.textColor === 'text-white' ? 'text-purple-200' : 'text-gray-500'} text-sm`}>
                  {action.desc}
                </p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

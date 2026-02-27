import { useState } from 'react';
import { Plus, Search, Filter, Music, Calendar, Play, MoreVertical } from 'lucide-react';

export default function Releases() {
  const [releases] = useState([
    {
      id: 1,
      title: 'Summer Vibes',
      artist: 'Your Name',
      type: 'Single',
      releaseDate: '2024-01-15',
      status: 'Live',
      streams: '45.2K',
      revenue: '$234.56',
      cover: '/api/placeholder/60/60'
    },
    {
      id: 2,
      title: 'Night Drive',
      artist: 'Your Name',
      type: 'EP',
      releaseDate: '2024-02-01',
      status: 'Processing',
      streams: '-',
      revenue: '-',
      cover: '/api/placeholder/60/60'
    },
    {
      id: 3,
      title: 'Acoustic Sessions',
      artist: 'Your Name',
      type: 'Album',
      releaseDate: '2023-12-10',
      status: 'Live',
      streams: '12.8K',
      revenue: '$89.23',
      cover: '/api/placeholder/60/60'
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredReleases = releases.filter(release => {
    const matchesSearch = release.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         release.artist.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || release.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Releases</h1>
              <p className="text-gray-600">Manage your music releases</p>
            </div>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>New Release</span>
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search releases..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-4">
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="live">Live</option>
                <option value="processing">Processing</option>
                <option value="draft">Draft</option>
              </select>
              <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Filter className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Releases Grid */}
        <div className="grid gap-6">
          {filteredReleases.map((release) => (
            <div key={release.id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition">
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    {/* Cover Art */}
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                      <Music className="w-8 h-8 text-gray-400" />
                    </div>
                    
                    {/* Release Info */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{release.title}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          release.status === 'Live' 
                            ? 'bg-green-100 text-green-800' 
                            : release.status === 'Processing'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {release.status}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-2">{release.artist} • {release.type}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{release.releaseDate}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Play className="w-4 h-4" />
                          <span>{release.streams} streams</span>
                        </div>
                        <div className="font-medium text-green-600">
                          {release.revenue}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredReleases.length === 0 && (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border">
            <Music className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No releases found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || filterStatus !== 'all' 
                ? 'Try adjusting your search or filters'
                : 'Get started by uploading your first release'
              }
            </p>
            {!searchTerm && filterStatus === 'all' && (
              <button className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition">
                Create Your First Release
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

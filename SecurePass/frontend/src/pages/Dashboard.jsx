import React, { useState, useEffect } from 'react';
import API from '../services/api';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import PasswordCard from '../components/PasswordCard';
import AddPasswordModal from '../components/AddPasswordModal';
import { FaPlus, FaSearch } from 'react-icons/fa';

const Dashboard = () => {
  const [passwords, setPasswords] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPassword, setEditingPassword] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchPasswords = async () => {
    try {
      const { data } = await API.get('/passwords');
      setPasswords(data);
    } catch (error) {
      console.error('Error fetching passwords', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPasswords();
  }, []);

  const handleSavePassword = async (passwordData) => {
    try {
      if (editingPassword) {
        await API.put(`/passwords/${editingPassword._id}`, passwordData);
      } else {
        await API.post('/passwords', passwordData);
      }
      setIsModalOpen(false);
      setEditingPassword(null);
      fetchPasswords();
    } catch (error) {
      console.error('Error saving password', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this password?')) {
      try {
        await API.delete(`/passwords/${id}`);
        setPasswords(passwords.filter(p => p._id !== id));
      } catch (error) {
        console.error('Error deleting password', error);
      }
    }
  };

  const openEditModal = (password) => {
    setEditingPassword(password);
    setIsModalOpen(true);
  };

  const openAddModal = () => {
    setEditingPassword(null);
    setIsModalOpen(true);
  };

  const filteredPasswords = passwords.filter(p => 
    p.websiteName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-white dark:bg-black overflow-hidden transition-colors duration-300">
      <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      
      <div className="flex-1 flex flex-col md:ml-64 h-full relative overflow-y-auto overflow-x-hidden">
        {/* Background blobs for premium feel */}
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-fuchsia-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-30 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-cyan-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-30 pointer-events-none"></div>
        <div className="absolute top-[40%] left-[20%] w-96 h-96 bg-emerald-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 pointer-events-none"></div>

        <Navbar toggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)} />

        <div className="p-4 md:p-8 z-10 flex-1">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-1 transition-colors">My Vault</h1>
              <p className="text-slate-500 dark:text-slate-400 transition-colors">Manage and view your stored credentials</p>
            </div>
            
            <button 
              onClick={openAddModal}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/20 transform transition-all hover:-translate-y-0.5 font-medium whitespace-nowrap"
            >
              <FaPlus /> Add Password
            </button>
          </div>

          {/* Stats / Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="relative overflow-hidden p-6 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-50 dark:from-blue-900/40 to-white dark:to-slate-900 shadow-[0_0_15px_rgba(59,130,246,0.15)] group hover:shadow-[0_0_25px_rgba(59,130,246,0.3)] transition-all">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/20 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
              <h3 className="text-blue-600 dark:text-blue-300 text-sm font-medium mb-1 transition-colors">Total Passwords</h3>
              <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 dark:from-blue-400 to-cyan-500 dark:to-cyan-300">{passwords.length}</p>
            </div>
            <div className="relative overflow-hidden p-6 rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-50 dark:from-purple-900/40 to-white dark:to-slate-900 shadow-[0_0_15px_rgba(168,85,247,0.15)] group hover:shadow-[0_0_25px_rgba(168,85,247,0.3)] transition-all">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/20 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
              <h3 className="text-purple-600 dark:text-purple-300 text-sm font-medium mb-1 transition-colors">Categories</h3>
              <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 dark:from-purple-400 to-fuchsia-500 dark:to-fuchsia-300">{new Set(passwords.map(p => p.category)).size}</p>
            </div>
            <div className="relative overflow-hidden p-6 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-50 dark:from-emerald-900/40 to-white dark:to-slate-900 shadow-[0_0_15px_rgba(16,185,129,0.15)] group hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/20 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
              <h3 className="text-emerald-600 dark:text-emerald-300 text-sm font-medium mb-1 transition-colors">Recently Added</h3>
              <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 dark:from-emerald-400 to-teal-500 dark:to-teal-300">
                {passwords.filter(p => new Date(p.createdAt) > new Date(Date.now() - 7*24*60*60*1000)).length}
              </p>
            </div>
          </div>

          <div className="mb-6 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FaSearch className="text-slate-400 dark:text-slate-500" />
            </div>
            <input 
              type="text" 
              placeholder="Search passwords by app or category..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-xl py-3 pl-11 pr-4 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-sm dark:shadow-inner"
            />
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : filteredPasswords.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
              {filteredPasswords.map(password => (
                <PasswordCard 
                  key={password._id} 
                  password={password} 
                  onDelete={handleDelete}
                  onEdit={openEditModal}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 glass-panel rounded-3xl border border-slate-200 dark:border-slate-700/50 transition-colors">
              <div className="inline-block p-4 rounded-full bg-slate-100 dark:bg-slate-800 mb-4 transition-colors">
                <FaSearch className="text-4xl text-slate-400 dark:text-slate-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 transition-colors">No passwords found</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto transition-colors">
                {searchTerm ? "No passwords match your search criteria." : "You haven't saved any passwords yet. Click the Add Password button to get started."}
              </p>
              {!searchTerm && (
                <button 
                  onClick={openAddModal}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
                >
                  Add Your First Password
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <AddPasswordModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSavePassword}
        editingPassword={editingPassword}
      />
    </div>
  );
};

export default Dashboard;

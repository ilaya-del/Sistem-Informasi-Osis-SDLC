/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  ClipboardList, 
  Calendar, 
  LogOut, 
  Plus, 
  Pencil, 
  Trash2, 
  Search,
  Bell,
  UserCircle,
  Menu,
  X,
  ChevronRight,
  School
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Member, Program, Activity, ViewType } from './types';

export default function App() {
  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('siosis_auth') === 'true';
  });
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Data States
  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('siosis_members');
    return saved ? JSON.parse(saved) : [];
  });
  const [programs, setPrograms] = useState<Program[]>(() => {
    const saved = localStorage.getItem('siosis_programs');
    return saved ? JSON.parse(saved) : [];
  });
  const [activities, setActivities] = useState<Activity[]>(() => {
    const saved = localStorage.getItem('siosis_activities');
    return saved ? JSON.parse(saved) : [];
  });

  // UI States
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Form States (for adding/editing)
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Persistence
  useEffect(() => {
    localStorage.setItem('siosis_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('siosis_programs', JSON.stringify(programs));
  }, [programs]);

  useEffect(() => {
    localStorage.setItem('siosis_activities', JSON.stringify(activities));
  }, [activities]);

  // Auth Handlers
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'osis123') {
      setIsLoggedIn(true);
      localStorage.setItem('siosis_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('Username atau password salah (admin/osis123)');
    }
  };

  const handleLogout = () => {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
      setIsLoggedIn(false);
      localStorage.removeItem('siosis_auth');
    }
  };

  // CRUD Handlers
  const addMember = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newMember: Member = {
      id: editingId || Date.now().toString(),
      name: formData.get('name') as string,
      position: formData.get('position') as string,
      class: formData.get('class') as string,
    };

    if (editingId) {
      setMembers(members.map(m => m.id === editingId ? newMember : m));
      setEditingId(null);
      alert('Data anggota berhasil diperbarui! ✨');
    } else {
      setMembers([...members, newMember]);
      alert('Anggota baru berhasil ditambahkan! 🎈');
    }
    e.currentTarget.reset();
  };

  const addProgram = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newProgram: Program = {
      id: editingId || Date.now().toString(),
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      category: formData.get('category') as string,
    };

    if (editingId) {
      setPrograms(programs.map(p => p.id === editingId ? newProgram : p));
      setEditingId(null);
      alert('Program kerja berhasil diperbarui! ✨');
    } else {
      setPrograms([...programs, newProgram]);
      alert('Program kerja baru berhasil ditambahkan! 🎈');
    }
    e.currentTarget.reset();
  };

  const addActivity = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newActivity: Activity = {
      id: editingId || Date.now().toString(),
      title: formData.get('title') as string,
      date: formData.get('date') as string,
      location: formData.get('location') as string,
    };

    if (editingId) {
      setActivities(activities.map(a => a.id === editingId ? newActivity : a));
      setEditingId(null);
      alert('Kegiatan berhasil diperbarui! ✨');
    } else {
      setActivities([...activities, newActivity]);
      alert('Kegiatan baru berhasil dijadwalkan! 🎈');
    }
    e.currentTarget.reset();
  };

  const deleteItem = (id: string, type: ViewType) => {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      if (type === 'members') setMembers(members.filter(m => m.id !== id));
      if (type === 'proker') setPrograms(programs.filter(p => p.id !== id));
      if (type === 'activities') setActivities(activities.filter(a => a.id !== id));
      alert('Data berhasil dihapus! 🗑️');
    }
  };

  // Login Page View
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#F0F9FF]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white w-full max-w-md p-10 rounded-[3rem] border-2 border-blue-osis-50 shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-osis-100 rounded-full -mr-16 -mt-16 blur-2xl opacity-40"></div>
          
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-blue-osis-400 rounded-3xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg shadow-blue-osis-200">
              <School size={40} />
            </div>
            <h1 className="text-3xl font-black text-blue-osis-900 tracking-tight">OSIS HUB</h1>
            <p className="text-blue-osis-400 font-semibold mt-2">Masuk ke Dashboard Sistem</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-black text-blue-osis-900 uppercase tracking-widest mb-2 ml-1">Username</label>
              <input 
                type="text" 
                className="cute-input" 
                placeholder="Ex: admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-black text-blue-osis-900 uppercase tracking-widest mb-2 ml-1">Password</label>
              <input 
                type="password" 
                className="cute-input" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            {authError && (
              <motion.p 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="text-red-400 text-sm text-center font-bold"
              >
                {authError}
              </motion.p>
            )}

            <button type="submit" className="cute-button-primary w-full py-4 text-lg">
              Buka Pintu Masuk ✨
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F0F9FF]">
      {/* Sidebar */}
      <aside className={`
        fixed left-0 top-0 h-full bg-white border-r border-blue-osis-100 z-50 transition-all duration-500
        ${isSidebarOpen ? 'w-64' : 'w-24'}
        flex flex-col p-6
      `}>
        <div className="flex items-center gap-3 px-2 mb-10">
          <div className="w-10 h-10 bg-blue-osis-400 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-osis-200">
            <School size={20} />
          </div>
          {isSidebarOpen && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-black text-xl text-blue-osis-900 tracking-tight">
              OSIS HUB
            </motion.span>
          )}
        </div>

        <nav className="flex-1 flex flex-col gap-2">
          <SidebarLink 
            icon={<LayoutDashboard size={22} />} 
            label="Dashboard" 
            isActive={currentView === 'dashboard'} 
            onClick={() => setCurrentView('dashboard')}
            collapsed={!isSidebarOpen}
          />
          <SidebarLink 
            icon={<Users size={22} />} 
            label="Anggota" 
            isActive={currentView === 'members'} 
            onClick={() => setCurrentView('members')}
            collapsed={!isSidebarOpen}
          />
          <SidebarLink 
            icon={<ClipboardList size={22} />} 
            label="Proker" 
            isActive={currentView === 'proker'} 
            onClick={() => setCurrentView('proker')}
            collapsed={!isSidebarOpen}
          />
          <SidebarLink 
            icon={<Calendar size={22} />} 
            label="Kegiatan" 
            isActive={currentView === 'activities'} 
            onClick={() => setCurrentView('activities')}
            collapsed={!isSidebarOpen}
          />
        </nav>

        <div className="mt-auto">
          <button 
            onClick={handleLogout}
            className={`
              w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-blue-osis-400 hover:bg-blue-osis-50 transition-all
              ${!isSidebarOpen ? 'justify-center' : ''}
            `}
          >
            <LogOut size={22} />
            {isSidebarOpen && <span className="font-bold">Logout</span>}
          </button>
        </div>

        {/* Sidebar Toggle */}
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute -right-4 top-10 w-8 h-8 bg-white border border-blue-osis-100 rounded-full flex items-center justify-center text-blue-osis-400 shadow-sm hover:text-blue-osis-500"
        >
          {isSidebarOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-500 ${isSidebarOpen ? 'ml-64' : 'ml-24'} p-8 min-h-screen flex flex-col gap-8`}>
        {/* Header */}
        <header className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-black text-blue-osis-900 tracking-tight">
              {currentView === 'dashboard' && 'Beranda Utama 👋'}
              {currentView === 'members' && 'Data Anggota 👥'}
              {currentView === 'proker' && 'Program Kerja 📂'}
              {currentView === 'activities' && 'Jadwal Kegiatan 📅'}
            </h2>
            <p className="text-blue-osis-400 font-semibold text-sm">
              {currentView === 'dashboard' ? 'Inilah ringkasan organisasi kamu hari ini.' : 'Kelola data organisasi dengan mudah.'}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-osis-200" size={18} />
              <input 
                type="text" 
                placeholder="Cari sesuatu..." 
                className="pl-12 pr-6 py-3 bg-white border-2 border-blue-osis-50 rounded-full focus:outline-none focus:border-blue-osis-200 w-64 font-medium text-sm transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3">
              <button className="w-12 h-12 bg-white border-2 border-blue-osis-50 rounded-2xl flex items-center justify-center text-blue-osis-400 hover:text-blue-osis-500 transition-colors">
                <Bell size={20} />
              </button>
              <div className="w-12 h-12 rounded-2xl bg-blue-osis-200 border-2 border-white overflow-hidden shadow-sm">
                <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=Felix" alt="Avatar" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        {/* Views */}
        <AnimatePresence mode="wait">
          {currentView === 'dashboard' && <DashboardView members={members} programs={programs} activities={activities} />}
          {currentView === 'members' && (
            <TableView 
              key="members"
              title="Anggota"
              data={members.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase()))}
              onAdd={addMember}
              onDelete={(id) => deleteItem(id, 'members')}
              onEdit={(m) => {
                setEditingId(m.id);
                // In a real app we'd scroll or show modal, here we assume form is present
              }}
              fields={[
                { name: 'name', label: 'Nama Lengkap', type: 'text' },
                { name: 'position', label: 'Jabatan', type: 'text' },
                { name: 'class', label: 'Kelas', type: 'text' }
              ]}
              editingId={editingId}
              cancelEdit={() => setEditingId(null)}
            />
          )}
          {currentView === 'proker' && (
            <TableView 
              key="proker"
              title="Program Kerja"
              data={programs.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()))}
              onAdd={addProgram}
              onDelete={(id) => deleteItem(id, 'proker')}
              onEdit={(p) => setEditingId(p.id)}
              fields={[
                { name: 'title', label: 'Nama Program', type: 'text' },
                { name: 'category', label: 'Divisi/Kategori', type: 'text' },
                { name: 'description', label: 'Deskripsi Singkat', type: 'textarea' }
              ]}
              editingId={editingId}
              cancelEdit={() => setEditingId(null)}
            />
          )}
          {currentView === 'activities' && (
            <TableView 
              key="activities"
              title="Kegiatan"
              data={activities.filter(a => a.title.toLowerCase().includes(searchQuery.toLowerCase()))}
              onAdd={addActivity}
              onDelete={(id) => deleteItem(id, 'activities')}
              onEdit={(a) => setEditingId(a.id)}
              fields={[
                { name: 'title', label: 'Nama Kegiatan', type: 'text' },
                { name: 'date', label: 'Tanggal', type: 'date' },
                { name: 'location', label: 'Tempat', type: 'text' }
              ]}
              editingId={editingId}
              cancelEdit={() => setEditingId(null)}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

// Sub-components
function SidebarLink({ icon, label, isActive, onClick, collapsed }: { icon: any, label: string, isActive: boolean, onClick: () => void, collapsed: boolean }) {
  return (
    <button 
      onClick={onClick}
      className={`
        w-full flex items-center gap-4 px-4 py-4 rounded-3xl transition-all duration-300 group
        ${isActive 
          ? 'bg-blue-osis-50 text-blue-osis-900 border-2 border-white shadow-sm' 
          : 'text-blue-osis-200 hover:bg-blue-osis-50 hover:text-blue-osis-400'}
        ${collapsed ? 'justify-center border-none shadow-none' : ''}
      `}
    >
      <div className={`${isActive ? 'text-blue-osis-400 scale-110' : 'transition-transform text-blue-osis-200 group-hover:scale-110 group-hover:text-blue-osis-400'}`}>
        {icon}
      </div>
      {!collapsed && <span className="font-black text-sm tracking-wide uppercase">{label}</span>}
    </button>
  );
}

function DashboardView({ members, programs, activities }: { members: Member[], programs: Program[], activities: Activity[] }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-1 md:grid-cols-4 grid-rows-3 gap-8 min-h-[600px]"
    >
      {/* Stats Cards */}
      <div className="md:col-span-1 bento-stat-card bg-blue-osis-100">
        <span className="text-4xl">🌈</span>
        <div>
          <p className="text-xs font-black text-blue-osis-400 uppercase tracking-widest">Total Anggota</p>
          <h3 className="text-4xl font-black text-blue-osis-900">{members.length}</h3>
        </div>
      </div>

      <div className="md:col-span-1 bento-stat-card bg-teal-osis-100">
        <span className="text-4xl">🚀</span>
        <div>
          <p className="text-xs font-black text-teal-osis-500 uppercase tracking-widest">Proker Aktif</p>
          <h3 className="text-4xl font-black text-teal-osis-500">{programs.length}</h3>
        </div>
      </div>

      <div className="md:col-span-1 bento-stat-card bg-indigo-osis-100">
        <span className="text-4xl">🧁</span>
        <div>
          <p className="text-xs font-black text-indigo-osis-500 uppercase tracking-widest">Agenda Esok</p>
          <h3 className="text-4xl font-black text-indigo-osis-500">{activities.length > 0 ? '0' + activities.length : '00'}</h3>
        </div>
      </div>

      {/* Calendar Widget */}
      <div className="md:col-span-1 md:row-span-2 bento-card">
        <h4 className="font-black text-blue-osis-900 mb-6 flex items-center gap-2 uppercase tracking-tighter">
          <span className="w-3 h-3 rounded-full bg-blue-osis-400"></span> Agenda Terdekat
        </h4>
        <div className="space-y-6">
          {activities.length > 0 ? activities.slice(0, 4).map((act) => (
            <div key={act.id} className="p-4 rounded-3xl bg-blue-osis-50 border-2 border-white shadow-sm hover:-translate-y-1 transition-transform cursor-default">
              <p className="text-[10px] font-black text-blue-osis-400 uppercase tracking-widest">
                {new Date(act.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })}
              </p>
              <p className="text-sm font-black text-blue-900 line-clamp-1">{act.title}</p>
            </div>
          )) : (
            <div className="text-center py-10 opacity-30">
              <Calendar className="mx-auto mb-2" size={32} />
              <p className="text-xs font-bold">Kosong...</p>
            </div>
          )}
        </div>
      </div>

      {/* Recent Members Table Card */}
      <div className="md:col-span-3 md:row-span-2 bento-card overflow-hidden !p-0">
        <div className="p-8 pb-4 flex justify-between items-center">
          <h4 className="text-xl font-black text-blue-osis-900 tracking-tight">Daftar Anggota Terbaru 👥</h4>
          <span className="text-sm font-bold text-blue-osis-400 hover:underline cursor-pointer">Lihat Semua</span>
        </div>
        <div className="overflow-x-auto px-8 pb-8">
          <table className="w-full text-left">
            <thead className="text-blue-osis-200 text-xs uppercase font-black tracking-widest border-b-2 border-blue-osis-50">
              <tr>
                <th className="pb-6">Nama Lengkap</th>
                <th className="pb-6">Jabatan</th>
                <th className="pb-6 text-right">Kelas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-osis-50">
              {members.length > 0 ? members.slice(0, 5).map((m) => (
                <tr key={m.id} className="group hover:bg-blue-osis-50/50 transition-colors">
                  <td className="py-5 font-black text-blue-osis-900 text-sm">{m.name}</td>
                  <td className="py-5 text-blue-osis-400 font-bold text-xs">{m.position}</td>
                  <td className="py-5 text-blue-osis-400 font-bold text-xs text-right uppercase">{m.class}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={3} className="py-20 text-center opacity-20 font-black italic">Belum ada anggota...</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="md:col-span-1 bento-stat-card bg-yellow-osis-100 !flex-row items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm">
          <Bell className="text-yellow-osis-600" size={20} />
        </div>
        <div>
          <p className="text-[10px] font-black text-yellow-osis-600 uppercase tracking-tighter">💡 Tips Admin</p>
          <p className="text-[10px] font-bold text-yellow-osis-600 leading-tight">Jangan lupa backup data kegiatan setiap akhir pekan ya! ✨</p>
        </div>
      </div>
    </motion.div>
  );
}

function TableView({ title, data, onAdd, onDelete, onEdit, fields, editingId, cancelEdit }: any) {
  const editingData = editingId ? data.find((d: any) => d.id === editingId) : null;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8"
    >
      {/* Form Card */}
      <div className="bento-card">
        <h3 className="font-black text-xl mb-8 text-blue-osis-900 flex items-center gap-4 uppercase tracking-tight">
          <div className="w-10 h-10 bg-blue-osis-100 rounded-2xl flex items-center justify-center text-blue-osis-400">
            {editingId ? <Pencil size={20} /> : <Plus size={20} />}
          </div>
          {editingId ? `Edit ${title}` : `Tambah ${title}`}
        </h3>
        <form onSubmit={onAdd} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-end">
          {fields.map((field: any) => (
            <div key={field.name} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
              <label className="block text-xs font-black text-blue-osis-900 uppercase tracking-widest mb-2 ml-1">{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea 
                  name={field.name}
                  className="cute-input min-h-[120px] resize-none"
                  placeholder={`Detail ${title}...`}
                  defaultValue={editingData ? editingData[field.name] : ''}
                  required
                />
              ) : (
                <input 
                  type={field.type}
                  name={field.name}
                  className="cute-input"
                  placeholder={`Masukkan ${field.label}...`}
                  defaultValue={editingData ? editingData[field.name] : ''}
                  required
                />
              )}
            </div>
          ))}
          <div className="flex gap-3">
            <button type="submit" className="cute-button-primary flex-1 py-4">
              {editingId ? 'Simpan' : 'Submit'}
            </button>
            {editingId && (
              <button type="button" onClick={cancelEdit} className="cute-button-secondary py-4 px-6">
                Batal
              </button>
            )}
          </div>
        </form>
      </div>

      {/* List Card */}
      <div className="bento-card !p-0 overflow-hidden">
        <div className="p-8 pb-4">
          <h3 className="text-xl font-black text-blue-osis-900 tracking-tight uppercase">List Data {title} 📂</h3>
        </div>
        <div className="overflow-x-auto p-8 pt-0">
          <table className="w-full text-left">
            <thead className="text-blue-osis-200 text-xs font-black tracking-widest uppercase border-b-2 border-blue-osis-50">
              <tr>
                <th className="pb-6 w-16">#</th>
                {fields.map((f: any) => (
                  <th key={f.name} className="pb-6">{f.label}</th>
                ))}
                <th className="pb-6 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-blue-osis-50">
              {data.length > 0 ? data.map((item: any, index: number) => (
                <tr key={item.id} className="group hover:bg-blue-osis-50/30 transition-colors">
                  <td className="py-6 text-blue-osis-200 font-black text-xs">{index + 1}</td>
                  {fields.map((f: any) => (
                    <td key={f.name} className="py-6">
                      <span className={`text-blue-osis-900 ${f.name === 'name' || f.name === 'title' ? 'font-black' : 'font-bold text-sm text-blue-osis-400'}`}>
                        {item[f.name]}
                      </span>
                    </td>
                  ))}
                  <td className="py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => onEdit(item)} className="p-3 bg-blue-osis-50 text-blue-osis-400 rounded-2xl hover:bg-blue-osis-400 hover:text-white transition-all shadow-sm active:scale-90">
                        <Pencil size={18} />
                      </button>
                      <button onClick={() => onDelete(item.id)} className="p-3 bg-red-50 text-red-400 rounded-2xl hover:bg-red-400 hover:text-white transition-all shadow-sm active:scale-90">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={fields.length + 2} className="py-24 text-center">
                    <div className="flex flex-col items-center gap-4 opacity-20">
                      <Search size={48} className="animate-bounce" />
                      <p className="font-black italic">Oops! Tidak ada data di sini...</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

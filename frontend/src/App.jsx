import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Users, 
  Bell, 
  Settings, 
  HelpCircle, 
  Search, 
  Plus, 
  LogOut, 
  MessageSquare, 
  Calendar, 
  AlertTriangle, 
  TrendingUp, 
  Clock, 
  X, 
  ChevronRight, 
  Shield, 
  CheckCircle,
  MessageCircle
} from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { api } from './utils/api';

// ----------------------------------------------------
// 1. LOGIN COMPONENT
// ----------------------------------------------------
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <LayoutDashboard />
            <span>FlowBoard</span>
          </div>
          <h2 className="auth-title">Welcome back</h2>
          <p className="auth-subtitle">Please enter your credentials to log in</p>
        </div>

        {error && <div style={{ color: 'var(--color-danger)', backgroundColor: 'var(--color-danger-bg)', padding: '10px', borderRadius: '6px', fontSize: '13px', marginBottom: '20px', fontWeight: '500', border: '1px solid #fecaca' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="aastha@flowboard.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-input" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-button" disabled={submitting}>
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          Don't have an account? <Link to="/signup" className="auth-link">Sign up</Link>
          <div style={{ marginTop: '16px', fontSize: '11px', color: 'var(--text-light)', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
            <strong>Demo Credentials:</strong><br />
            Admin: aastha@flowboard.com (pw: password123)<br />
            Member: rahul@flowboard.com (pw: password123)
          </div>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------
// 2. SIGNUP COMPONENT
// ----------------------------------------------------
const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [jobTitle, setJobTitle] = useState('Frontend dev');
  const [role, setRole] = useState('Member');
  const [avatar, setAvatar] = useState('avatar-1');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const avatarsList = ['avatar-1', 'avatar-2', 'avatar-3', 'avatar-4', 'avatar-5', 'avatar-6', 'avatar-7'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register({ name, email, password, role, jobTitle, avatar });
      navigate('/');
    } catch (err) {
      setError(err.message || 'Error occurred during registration');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <LayoutDashboard />
            <span>FlowBoard</span>
          </div>
          <h2 className="auth-title">Create account</h2>
          <p className="auth-subtitle">Join your team's workflow workspace</p>
        </div>

        {error && <div style={{ color: 'var(--color-danger)', backgroundColor: 'var(--color-danger-bg)', padding: '10px', borderRadius: '6px', fontSize: '13px', marginBottom: '20px', fontWeight: '500' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Rahul Mehta"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="rahul@flowboard.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-input" 
              placeholder="Min 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Role</label>
            <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="Member">Member (View & update task status)</option>
              <option value="Admin">Admin (Full project control)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Job Title Designation</label>
            <select className="form-select" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)}>
              <option value="Frontend dev">Frontend dev</option>
              <option value="Backend dev">Backend dev</option>
              <option value="Designer">Designer</option>
              <option value="Team Lead">Team Lead</option>
              <option value="QA Engineer">QA Engineer</option>
              <option value="Fullstack dev">Fullstack dev</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Choose Avatar Profile</label>
            <div className="avatar-selector">
              {avatarsList.map((av) => (
                <div 
                  key={av} 
                  className={`avatar-choice ${av} ${avatar === av ? 'selected' : ''}`}
                  onClick={() => setAvatar(av)}
                >
                  {av.split('-')[1]}
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="auth-button" disabled={submitting}>
            {submitting ? 'Creating account...' : 'Create Workspace Account'}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login" className="auth-link">Log in</Link>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------
// 3. LAYOUT / WRAPPER WITH SIDEBAR & HEADER
// ----------------------------------------------------
const AppLayout = ({ children, activeTab, setActiveTab }) => {
  const { user, logout, updateStatus } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const changeStatus = async (newStatus) => {
    try {
      await updateStatus(newStatus);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar navigation */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <LayoutDashboard size={18} />
          </div>
          <span>FlowBoard</span>
        </div>

        <ul className="sidebar-menu">
          <li 
            className={`sidebar-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => { setActiveTab('dashboard'); navigate('/'); }}
          >
            <LayoutDashboard />
            Dashboard
          </li>
          <li 
            className={`sidebar-item ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => { setActiveTab('tasks'); navigate('/tasks'); }}
          >
            <CheckSquare />
            My Tasks
          </li>
          <li 
            className={`sidebar-item ${activeTab === 'team' ? 'active' : ''}`}
            onClick={() => { setActiveTab('team'); navigate('/team'); }}
          >
            <Users />
            Team List
          </li>
          <li className="sidebar-item" onClick={() => alert('Check-ins are integrated dynamically in the Dashboard view!')}>
            <Calendar />
            Check-ins
          </li>
          <li className="sidebar-item" onClick={() => alert('Chat discussions are integrated dynamically in the Dashboard view!')}>
            <MessageSquare />
            Communication
          </li>
        </ul>

        <div className="sidebar-footer">
          <div 
            className="sidebar-item" 
            style={{ color: 'var(--color-danger)' }}
            onClick={handleLogout}
          >
            <LogOut />
            Sign Out
          </div>
          <div className="sidebar-item" style={{ borderTop: '1px solid var(--border-color)', marginTop: '8px', padding: '12px 14px 0 14px' }}>
            <Settings />
            Settings
          </div>
          <div className="sidebar-item">
            <HelpCircle />
            Help & Support
          </div>
        </div>
      </aside>

      {/* Main workspace section */}
      <div className="main-wrapper">
        <header className="header">
          <div className="search-bar">
            <Search />
            <input type="text" placeholder="Search tasks, people, tags..." />
          </div>

          <div className="header-right">
            <div className="notification-bell">
              <Bell size={18} />
              <div className="notification-badge"></div>
            </div>

            <div className="profile-widget">
              <div className={`profile-avatar avatar-${user?.avatar?.split('-')[1] || '1'}`}>
                {user?.name ? user.name[0] : 'U'}
              </div>
              <div className="profile-details">
                <span className="profile-name">{user?.name || 'User'}</span>
                <span className="profile-role" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {user?.jobTitle || 'Team Member'}
                  <select 
                    style={{ border: 'none', background: 'transparent', fontSize: '10px', color: 'var(--primary-color)', cursor: 'pointer', fontWeight: '600', padding: '0' }}
                    value={user?.status} 
                    onChange={(e) => changeStatus(e.target.value)}
                  >
                    <option value="Online">Online</option>
                    <option value="Away">Away</option>
                    <option value="Offline">Offline</option>
                  </select>
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
};

// ----------------------------------------------------
// 4. MAIN DASHBOARD VIEW
// ----------------------------------------------------
const DashboardView = ({ 
  tasks, 
  users, 
  checkIns, 
  messages, 
  onAddTaskClick, 
  onAddMemberClick, 
  onAddCheckInClick, 
  onAddMessageClick 
}) => {
  const { user } = useAuth();
  
  // STATS CALCULATIONS (Dynamic from DB)
  const completedCount = tasks.filter(t => t.status === 'Completed').length;
  const totalCount = tasks.length;
  const overdueCount = tasks.filter(t => {
    const due = new Date(t.dueDate);
    const now = new Date();
    return due < now && t.status !== 'Completed';
  }).length;
  
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  
  const upcomingCount = tasks.filter(t => {
    const due = new Date(t.dueDate);
    const now = new Date();
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    return due > now && due <= nextWeek && t.status !== 'Completed';
  }).length;

  return (
    <div>
      {/* Banner */}
      <div className="welcome-banner">
        <h1 className="welcome-title">Welcome, {user?.name || 'Developer'}</h1>
        <p className="welcome-subtitle">Quick overview of your team's productivity and progress.</p>
      </div>

      {/* 4 Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-title">Today's Task</span>
            <div className="stat-icon-box today">
              <CheckCircle />
            </div>
          </div>
          <span className="stat-value">{completedCount}/{totalCount}</span>
          <span className="stat-footer">
            {totalCount - completedCount} remaining
          </span>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-title">Overdue Tasks</span>
            <div className="stat-icon-box overdue">
              <AlertTriangle />
            </div>
          </div>
          <span className="stat-value" style={{ color: overdueCount > 0 ? 'var(--color-danger)' : 'inherit' }}>
            {overdueCount}
          </span>
          <span className="stat-footer" style={{ color: overdueCount > 0 ? 'var(--color-danger-text)' : 'inherit' }}>
            {overdueCount > 0 ? 'Need attention' : 'All caught up!'}
          </span>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-title">This Week's Progress</span>
            <div className="stat-icon-box progress">
              <TrendingUp />
            </div>
          </div>
          <span className="stat-value">{completionRate}%</span>
          <span className="stat-footer">
            <span className="trend-up">+12%</span> from last week
          </span>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-title">Upcoming Deadlines</span>
            <div className="stat-icon-box upcoming">
              <Clock />
            </div>
          </div>
          <span className="stat-value">{upcomingCount}</span>
          <span className="stat-footer">
            This week
          </span>
        </div>
      </div>

      {/* Main Split Content Grid */}
      <div className="dashboard-grid">
        {/* Left Side Column */}
        <div className="dashboard-left-col">
          {/* Team Members List */}
          <div className="dashboard-card">
            <div className="card-header">
              <div className="card-title-box">
                <span className="card-main-title">Team Members</span>
                <span className="card-subtitle">{users.filter(u => u.status === 'Online').length} of {users.length} online</span>
              </div>
              <div className="btn-action-group">
                <div className="btn-icon-square">
                  <Search size={14} />
                </div>
                {user?.role === 'Admin' && (
                  <button className="btn-primary" onClick={onAddMemberClick}>
                    <Plus /> Add Member
                  </button>
                )}
              </div>
            </div>

            <div className="team-member-list">
              {users.map((m) => {
                // Find what this member is currently working on (latest in-progress/not started task)
                const activeTask = tasks.find(t => t.assignee?._id === m._id && t.status !== 'Completed');
                return (
                  <div className="team-member-row" key={m._id}>
                    <div className="member-info-box">
                      <div className="member-avatar">
                        <div className={`member-avatar-img avatar-${m.avatar?.split('-')[1] || '1'}`}>
                          {m.name ? m.name[0] : 'U'}
                        </div>
                        <div className={`status-badge-dot ${m.status?.toLowerCase() || 'online'}`}></div>
                      </div>
                      <div className="member-text">
                        <div className="member-name-role">
                          <span className="member-name">{m.name}</span>
                          <span className="member-role-tag">{m.jobTitle}</span>
                        </div>
                        <span className="member-task-description">
                          {activeTask ? activeTask.title : 'No active task assigned'}
                        </span>
                      </div>
                    </div>

                    <div className={`member-status-box ${m.status?.toLowerCase() || 'online'}`}>
                      {m.status || 'Online'}
                    </div>
                  </div>
                );
              })}
            </div>
            <Link to="/team" className="card-footer-link">View All Team Members</Link>
          </div>
        </div>

        {/* Right Side Column */}
        <div className="dashboard-right-col">
          {/* Latest Check-ins */}
          <div className="dashboard-card">
            <div className="card-header">
              <div className="card-title-box">
                <span className="card-main-title">Latest Check-ins</span>
                <span className="card-subtitle">Team update from today</span>
              </div>
              <button className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }} onClick={onAddCheckInClick}>
                <Plus size={12} /> Add Check-in
              </button>
            </div>

            <div className="checkins-list">
              {checkIns.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-light)', fontSize: '13px' }}>No check-ins logged today yet.</div>
              ) : (
                checkIns.map((c) => (
                  <div className="checkin-row" key={c._id}>
                    <div className={`checkin-avatar avatar-${c.user?.avatar?.split('-')[1] || '1'}`}>
                      {c.user?.name ? c.user.name[0] : 'U'}
                    </div>
                    <div className="checkin-content-box">
                      <div className="checkin-user-time">
                        <span className="checkin-username">{c.user?.name || 'Team member'}</span>
                        <span className="checkin-time">
                          {new Date(c.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="checkin-text">{c.content}</p>
                      <span className={`checkin-status-badge ${c.status?.toLowerCase().replace(' ', '-')}`}>
                        {c.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Messages / Latest Conversations */}
          <div className="dashboard-card">
            <div className="card-header">
              <div className="card-title-box">
                <span className="card-main-title">Recent Messages</span>
                <span className="card-subtitle">Latest team conversations</span>
              </div>
              <button className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }} onClick={onAddMessageClick}>
                <MessageCircle size={12} /> Open Chat
              </button>
            </div>

            <div className="messages-list">
              {messages.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-light)', fontSize: '13px' }}>No active team threads.</div>
              ) : (
                messages.map((m) => (
                  <div className="message-row" key={m._id}>
                    <div className={`checkin-avatar avatar-${m.user?.avatar?.split('-')[1] || '1'}`}>
                      {m.user?.name ? m.user.name[0] : 'U'}
                    </div>
                    <div className="checkin-content-box">
                      <div className="message-user-box">
                        <div className="message-username-tag">
                          <span className="checkin-username">{m.user?.name || 'Developer'}</span>
                          {m.tags && m.tags.map(t => (
                            <span key={t} className="message-user-tag">{t}</span>
                          ))}
                        </div>
                        <span className="checkin-time">
                          {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="message-text">{m.content}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------
// 5. TASKS MANAGER VIEW
// ----------------------------------------------------
const TasksView = ({ tasks, users, projects, onAddTaskClick, onStatusChange, onDeleteTask }) => {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [assigneeFilter, setAssigneeFilter] = useState('');

  // Apply filters client-side
  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || 
      (t.description && t.description.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === '' || t.status === statusFilter;
    const matchesAssignee = assigneeFilter === '' || t.assignee?._id === assigneeFilter;
    return matchesSearch && matchesStatus && matchesAssignee;
  });

  const getStatusClass = (st) => {
    return st.toLowerCase().replace(' ', '-');
  };

  const handleStatusToggle = async (t) => {
    // Only allow updating if Admin OR the logged-in user is the assignee of the task
    if (user.role !== 'Admin' && t.assignee?._id !== user._id) {
      alert("Role Block: You can only track and update progress for tasks assigned specifically to you.");
      return;
    }

    const statuses = ['Not started', 'in-progress', 'Completed'];
    const currentIndex = statuses.indexOf(t.status);
    const nextIndex = (currentIndex + 1) % statuses.length;
    const nextStatus = statuses[nextIndex];

    try {
      await onStatusChange(t._id, nextStatus);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="tasks-container">
      <div className="welcome-banner">
        <h1 className="welcome-title">Project Tasks Board</h1>
        <p className="welcome-subtitle">Create, filter, and track statuses of active operations.</p>
      </div>

      {/* Toolbar filters */}
      <div className="tasks-toolbar">
        <div className="filters-group">
          <div className="search-bar" style={{ width: '240px' }}>
            <Search />
            <input 
              type="text" 
              placeholder="Search active tasks..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select 
            className="filter-select" 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Not started">Not Started</option>
            <option value="in-progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select 
            className="filter-select" 
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value)}
          >
            <option value="">All Assignees</option>
            {users.map(u => (
              <option key={u._id} value={u._id}>{u.name}</option>
            ))}
          </select>
        </div>

        {user?.role === 'Admin' && (
          <button className="btn-primary" onClick={onAddTaskClick}>
            <Plus /> New Task
          </button>
        )}
      </div>

      {/* Tasks Table */}
      <div className="tasks-table-card">
        {filteredTasks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
            No tasks found matching current filters.
          </div>
        ) : (
          <table className="tasks-table">
            <thead>
              <tr>
                <th>Task Details</th>
                <th>Project</th>
                <th>Assignee</th>
                <th>Priority</th>
                <th>Due Date</th>
                <th>Status (Click Toggle)</th>
                {user?.role === 'Admin' && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((t) => (
                <tr key={t._id}>
                  <td>
                    <div className="task-title-cell">{t.title}</div>
                    <div className="task-desc-sub">{t.description || 'No description provided.'}</div>
                  </td>
                  <td>
                    <span style={{ fontWeight: '500', color: 'var(--text-title)' }}>
                      {t.project?.name || 'General Project'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div className={`profile-avatar avatar-${t.assignee?.avatar?.split('-')[1] || '1'}`} style={{ width: '24px', height: '24px', fontSize: '10px', boxShadow: 'none', border: 'none' }}>
                        {t.assignee?.name ? t.assignee.name[0] : 'U'}
                      </div>
                      <span style={{ fontSize: '13px', fontWeight: '500' }}>{t.assignee?.name || 'Unassigned'}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`priority-tag ${t.priority?.toLowerCase() || 'medium'}`}>
                      {t.priority}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
                      <Calendar size={13} style={{ color: 'var(--text-light)' }} />
                      <span style={{ color: new Date(t.dueDate) < new Date() && t.status !== 'Completed' ? 'var(--color-danger)' : 'inherit', fontWeight: new Date(t.dueDate) < new Date() && t.status !== 'Completed' ? '600' : '400' }}>
                        {new Date(t.dueDate).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span 
                      className={`status-tag ${getStatusClass(t.status)}`}
                      onClick={() => handleStatusToggle(t)}
                      title="Click to cycle status"
                    >
                      {t.status}
                    </span>
                  </td>
                  {user?.role === 'Admin' && (
                    <td>
                      <div className="action-menu">
                        <button 
                          className="btn-table-action delete" 
                          onClick={() => { if(confirm('Are you sure you want to delete this task?')) onDeleteTask(t._id); }}
                          title="Delete task"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

// ----------------------------------------------------
// 6. TEAM MEMBERS VIEW
// ----------------------------------------------------
const TeamListView = ({ users, tasks }) => {
  return (
    <div>
      <div className="welcome-banner">
        <h1 className="welcome-title">Core Team Roster</h1>
        <p className="welcome-subtitle">List of full workspace contributors and active responsibilities.</p>
      </div>

      <div className="dashboard-card" style={{ maxWidth: '900px' }}>
        <div className="team-member-list">
          {users.map((m) => {
            const memberTasks = tasks.filter(t => t.assignee?._id === m._id);
            const active = memberTasks.filter(t => t.status !== 'Completed').length;
            const completed = memberTasks.filter(t => t.status === 'Completed').length;
            
            return (
              <div className="team-member-row" key={m._id} style={{ padding: '16px 0' }}>
                <div className="member-info-box">
                  <div className="member-avatar" style={{ width: '48px', height: '48px' }}>
                    <div className={`member-avatar-img avatar-${m.avatar?.split('-')[1] || '1'}`} style={{ width: '48px', height: '48px', fontSize: '16px' }}>
                      {m.name ? m.name[0] : 'U'}
                    </div>
                    <div className={`status-badge-dot ${m.status?.toLowerCase() || 'online'}`} style={{ width: '12px', height: '12px' }}></div>
                  </div>
                  <div className="member-text" style={{ marginLeft: '6px' }}>
                    <div className="member-name-role">
                      <span className="member-name" style={{ fontSize: '15px' }}>{m.name}</span>
                      <span className="member-role-tag">{m.jobTitle}</span>
                      <span className="member-role-tag" style={{ background: m.role === 'Admin' ? 'var(--primary-light)' : '#f1f5f9', color: m.role === 'Admin' ? 'var(--primary-color)' : 'var(--text-muted)' }}>{m.role}</span>
                    </div>
                    <span className="member-task-description" style={{ fontSize: '13px' }}>
                      Email: {m.email} | Workload: {active} active, {completed} completed tasks
                    </span>
                  </div>
                </div>

                <div className={`member-status-box ${m.status?.toLowerCase() || 'online'}`} style={{ fontSize: '12px' }}>
                  {m.status || 'Online'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------
// 7. INTERACTIVE MODALS FOR DIALOG ACTIONS
// ----------------------------------------------------

// Modal: Add Task
const AddTaskModal = ({ isOpen, onClose, users, projects, onSave }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectId, setProjectId] = useState('');
  const [assigneeId, setAssigneeId] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    if (projects.length > 0) setProjectId(projects[0]._id);
    if (users.length > 0) setAssigneeId(users[0]._id);
  }, [projects, users, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !projectId || !assigneeId || !dueDate) {
      alert('Please fill out all required details');
      return;
    }
    onSave({ title, description, project: projectId, assignee: assigneeId, priority, dueDate });
    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <span className="modal-title">Create Operational Task</span>
          <button className="modal-close" onClick={onClose}><X size={16} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Task Title *</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="e.g. Integrate Auth Token logic"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea 
              className="form-input" 
              style={{ minHeight: '80px', resize: 'vertical' }}
              placeholder="Add comprehensive specifications..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Associated Project *</label>
            <select className="form-select" value={projectId} onChange={(e) => setProjectId(e.target.value)} required>
              {projects.map(p => (
                <option key={p._id} value={p._id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Assigned Resource *</label>
            <select className="form-select" value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)} required>
              {users.map(u => (
                <option key={u._id} value={u._id}>{u.name} ({u.jobTitle})</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Operational Priority</label>
            <select className="form-select" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Target Due Date *</label>
            <input 
              type="date" 
              className="form-input" 
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">Create Task</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Modal: Add Member
const AddMemberModal = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password123'); // default
  const [jobTitle, setJobTitle] = useState('Frontend dev');
  const [role, setRole] = useState('Member');
  const [avatar, setAvatar] = useState('avatar-2');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert('Please fill out all required details');
      return;
    }
    onSave({ name, email, password, jobTitle, role, avatar });
    setName('');
    setEmail('');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <span className="modal-title">Invite Team Contributor</span>
          <button className="modal-close" onClick={onClose}><X size={16} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Name *</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="e.g. Rahul Mehta"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="e.g. rahul@flowboard.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">System Role</label>
            <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="Member">Member (Standard access)</option>
              <option value="Admin">Admin (Full privileges)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Job Title Designation</label>
            <select className="form-select" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)}>
              <option value="Frontend dev">Frontend dev</option>
              <option value="Backend dev">Backend dev</option>
              <option value="Designer">Designer</option>
              <option value="Team Lead">Team Lead</option>
              <option value="QA Engineer">QA Engineer</option>
              <option value="Fullstack dev">Fullstack dev</option>
            </select>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">Add Member</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Modal: Add Check-In
const AddCheckInModal = ({ isOpen, onClose, onSave }) => {
  const [content, setContent] = useState('');
  const [status, setStatus] = useState('in-progress');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content) return;
    onSave({ content, status });
    setContent('');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <span className="modal-title">Log Daily Task Check-in</span>
          <button className="modal-close" onClick={onClose}><X size={16} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">What are you working on today? *</label>
            <textarea 
              className="form-input" 
              style={{ minHeight: '80px', resize: 'vertical' }}
              placeholder="Provide a quick review of completed goals or blockages..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Workflow Status</label>
            <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="in-progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Not started">Not Started</option>
            </select>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">Post Check-in</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Modal: Add Message
const AddMessageModal = ({ isOpen, onClose, onSave }) => {
  const [content, setContent] = useState('');
  const [tag, setTag] = useState('#development');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content) return;
    onSave({ content, tags: [tag] });
    setContent('');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <span className="modal-title">Open Chat Discussion Thread</span>
          <button className="modal-close" onClick={onClose}><X size={16} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Message Content *</label>
            <textarea 
              className="form-input" 
              style={{ minHeight: '80px', resize: 'vertical' }}
              placeholder="Type your message conversation..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Categorization Tag</label>
            <select className="form-select" value={tag} onChange={(e) => setTag(e.target.value)}>
              <option value="#development">#development</option>
              <option value="#designer">#designer</option>
              <option value="#general">#general</option>
              <option value="#marketing">#marketing</option>
            </select>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">Submit Message</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ----------------------------------------------------
// 8. ROUTING BOOTSTRAPPER AND SIMULATOR
// ----------------------------------------------------
const AppRoutes = () => {
  const { user, loading, forceSetUserRole } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // LIVE SYSTEM STATE
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [checkIns, setCheckIns] = useState([]);
  const [messages, setMessages] = useState([]);

  // Modal open controllers
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);

  // Sync state data from API when authenticated user mounts
  const syncData = async () => {
    if (!user) return;
    try {
      const allUsers = await api.auth.getUsers();
      setUsers(allUsers);
      
      const allProjects = await api.projects.list();
      setProjects(allProjects);
      
      const allTasks = await api.tasks.list();
      setTasks(allTasks);

      const allCheckins = await api.checkins.list();
      setCheckIns(allCheckins);

      const allMessages = await api.messages.list();
      setMessages(allMessages);
    } catch (error) {
      console.error('State Synchronization Failure:', error.message);
    }
  };

  useEffect(() => {
    syncData();
  }, [user]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'var(--bg-app)', flexDirection: 'column', gap: '12px' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '3px solid var(--primary-light)', borderTopColor: 'var(--primary-color)', animation: 'spin 1s linear infinite' }}></div>
        <span style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '600' }}>Configuring FlowBoard environment...</span>
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes spin { to { transform: rotate(360deg); } }
        `}} />
      </div>
    );
  }

  // Operation Handlers
  const handleSaveTask = async (taskData) => {
    try {
      const newTask = await api.tasks.create(taskData);
      setTasks(prev => [newTask, ...prev]);
    } catch (err) {
      alert('Error creating task: ' + err.message);
    }
  };

  const handleInviteMember = async (memberData) => {
    try {
      const newMember = await api.auth.register(memberData);
      setUsers(prev => [...prev, newMember]);
      
      // Auto-assign member to the default project if it exists
      if (projects.length > 0) {
        await api.projects.addMember(projects[0]._id, newMember._id);
      }
      // Re-sync to update complete populates
      syncData();
    } catch (err) {
      alert('Error creating member: ' + err.message);
    }
  };

  const handleSaveCheckIn = async (checkInData) => {
    try {
      const newCheck = await api.checkins.create(checkInData);
      setCheckIns(prev => [newCheck, ...prev]);
    } catch (err) {
      alert('Error posting checkin: ' + err.message);
    }
  };

  const handleSaveMessage = async (msgData) => {
    try {
      const newMsg = await api.messages.create(msgData);
      setMessages(prev => [newMsg, ...prev]);
    } catch (err) {
      alert('Error sending message: ' + err.message);
    }
  };

  const handleStatusChange = async (taskId, nextStatus) => {
    try {
      const updated = await api.tasks.update(taskId, { status: nextStatus });
      setTasks(prev => prev.map(t => t._id === taskId ? updated : t));
    } catch (err) {
      alert('Failed to update status: ' + err.message);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await api.tasks.delete(taskId);
      setTasks(prev => prev.filter(t => t._id !== taskId));
    } catch (err) {
      alert('Failed to delete: ' + err.message);
    }
  };

  // Toggle user role instantly for demonstration validation
  const toggleRoleSimulate = () => {
    const nextRole = user.role === 'Admin' ? 'Member' : 'Admin';
    forceSetUserRole(nextRole);
    alert(`Live Role Switch Activated! You are now viewing FlowBoard as an '${nextRole}'`);
  };

  return (
    <>
      <Routes>
        <Route 
          path="/login" 
          element={!user ? <Login /> : <Navigate to="/" />} 
        />
        <Route 
          path="/signup" 
          element={!user ? <Signup /> : <Navigate to="/" />} 
        />
        
        <Route 
          path="/" 
          element={
            user ? (
              <AppLayout activeTab={activeTab} setActiveTab={setActiveTab}>
                <DashboardView 
                  tasks={tasks}
                  users={users}
                  checkIns={checkIns}
                  messages={messages}
                  onAddTaskClick={() => setIsTaskModalOpen(true)}
                  onAddMemberClick={() => setIsMemberModalOpen(true)}
                  onAddCheckInClick={() => setIsCheckInModalOpen(true)}
                  onAddMessageClick={() => setIsMessageModalOpen(true)}
                />
              </AppLayout>
            ) : (
              <Navigate to="/login" />
            )
          } 
        />

        <Route 
          path="/tasks" 
          element={
            user ? (
              <AppLayout activeTab={activeTab} setActiveTab={setActiveTab}>
                <TasksView 
                  tasks={tasks}
                  users={users}
                  projects={projects}
                  onAddTaskClick={() => setIsTaskModalOpen(true)}
                  onStatusChange={handleStatusChange}
                  onDeleteTask={handleDeleteTask}
                />
              </AppLayout>
            ) : (
              <Navigate to="/login" />
            )
          } 
        />

        <Route 
          path="/team" 
          element={
            user ? (
              <AppLayout activeTab={activeTab} setActiveTab={setActiveTab}>
                <TeamListView 
                  users={users}
                  tasks={tasks}
                />
              </AppLayout>
            ) : (
              <Navigate to="/login" />
            )
          } 
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {/* FLOATING DEVELOPER SWITCHER TOOLBADGE */}
      {user && (
        <div className="role-banner-switcher">
          <Shield size={13} style={{ color: 'var(--color-success)' }} />
          <span>Active Session: <strong>{user.role}</strong></span>
          <button className="role-switcher-btn" onClick={toggleRoleSimulate}>
            Toggle Role
          </button>
        </div>
      )}

      {/* Interactive Forms Modals Layer */}
      <AddTaskModal 
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        users={users}
        projects={projects}
        onSave={handleSaveTask}
      />

      <AddMemberModal 
        isOpen={isMemberModalOpen}
        onClose={() => setIsMemberModalOpen(false)}
        onSave={handleInviteMember}
      />

      <AddCheckInModal 
        isOpen={isCheckInModalOpen}
        onClose={() => setIsCheckInModalOpen(false)}
        onSave={handleSaveCheckIn}
      />

      <AddMessageModal 
        isOpen={isMessageModalOpen}
        onClose={() => setIsMessageModalOpen(false)}
        onSave={handleSaveMessage}
      />
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;

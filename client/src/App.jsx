
import { useEffect, useState } from 'react';
import './App.css';
import api from './services/api';

function App() {
  const [applications, setApplications] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const [selectedNotes, setSelectedNotes] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');

  const [formData, setFormData] = useState({
    company: '',
    role: '',
    appliedDate: '',
    status: 'Applied',
    notes: '',
  });

  const fetchApplications = async () => {
    try {
      const response = await api.get('/applications');
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const resetForm = () => {
    setFormData({
      company: '',
      role: '',
      appliedDate: '',
      status: 'Applied',
      notes: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(`/applications/${editingId}`, formData);
        alert('Application updated successfully!');
      } else {
        await api.post('/applications', formData);
        alert('Application added successfully!');
      }

      resetForm();
      fetchApplications();
    } catch (error) {
      console.error('Error saving application:', error);
      alert('Failed to save application.');
    }
  };

  const handleEdit = (app) => {
    setFormData({
      company: app.company || '',
      role: app.role || '',
      appliedDate: app.appliedDate
        ? new Date(app.appliedDate).toISOString().split('T')[0]
        : '',
      status: app.status || 'Applied',
      notes: app.notes || '',
    });

    setEditingId(app._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/applications/${id}`);
      alert('Application deleted successfully!');
      fetchApplications();
    } catch (error) {
      console.error('Error deleting application:', error);
      alert('Failed to delete application.');
    }
  };

  const totalApplications = applications.length;

  const appliedCount = applications.filter(
    (app) => app.status === 'Applied'
  ).length;

  const interviewCount = applications.filter(
    (app) => app.status === 'Interview'
  ).length;

  const selectedCount = applications.filter(
    (app) => app.status === 'Selected'
  ).length;

  const getStatusClass = (status) => {
    return `status-badge status-${status.toLowerCase()}`;
  };

  // Search and filter
  const filteredApplications = applications.filter((app) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (app.company || '').toLowerCase().includes(search) ||
      (app.role || '').toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === 'All' || app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Sort applications by applied date
  const sortedApplications = [...filteredApplications].sort((a, b) => {
    const dateA = a.appliedDate
      ? new Date(a.appliedDate).getTime()
      : 0;

    const dateB = b.appliedDate
      ? new Date(b.appliedDate).getTime()
      : 0;

    return sortOrder === 'newest'
      ? dateB - dateA
      : dateA - dateB;
  });

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>JobTrack</h2>

        <nav>
          <p
            className={activePage === 'dashboard' ? 'active' : ''}
            onClick={() => {
              setActivePage('dashboard');
              resetForm();
            }}
          >
            Dashboard
          </p>

          <p
            className={activePage === 'applications' ? 'active' : ''}
            onClick={() => {
              setActivePage('applications');
              resetForm();
            }}
          >
            Applications
          </p>
        </nav>
      </aside>

      <main className="main-content">
        <header>
          <h1>
            {activePage === 'dashboard' ? 'Dashboard' : 'Applications'}
          </h1>
          <p>
            {activePage === 'dashboard'
              ? 'Track and manage your job applications'
              : 'View and manage all your job applications'}
          </p>
        </header>

        <button
          onClick={() => {
            if (showForm) {
              resetForm();
            } else {
              resetForm();
              setShowForm(true);
            }
          }}
        >
          {showForm ? 'Close Form' : '+ Add Application'}
        </button>

        {showForm && (
          <form onSubmit={handleSubmit}>
            <h2>
              {editingId ? 'Edit Application' : 'Add New Application'}
            </h2>

            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={formData.company}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="role"
              placeholder="Job Role"
              value={formData.role}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="appliedDate"
              value={formData.appliedDate}
              onChange={handleChange}
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Applied">Applied</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

            <textarea
              name="notes"
              placeholder="Notes"
              value={formData.notes}
              onChange={handleChange}
            />

            <button type="submit">
              {editingId ? 'Update Application' : 'Save Application'}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel Edit
              </button>
            )}
          </form>
        )}

        {/* Dashboard Statistics */}
        {activePage === 'dashboard' && (
          <section className="stats">
            <div className="stat-card">
              <h3>Total Applications</h3>
              <h2>{totalApplications}</h2>
            </div>

            <div className="stat-card">
              <h3>Applied</h3>
              <h2>{appliedCount}</h2>
            </div>

            <div className="stat-card">
              <h3>Interviews</h3>
              <h2>{interviewCount}</h2>
            </div>

            <div className="stat-card">
              <h3>Offers</h3>
              <h2>{selectedCount}</h2>
            </div>
          </section>
        )}

        {/* Applications Page */}
        {activePage === 'applications' && (
          <section className="applications">
            <h2>All Applications</h2>

            <div className="application-filters">
              <input
                type="text"
                placeholder="Search company or job role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>

            {sortedApplications.length === 0 ? (
              <p>No matching applications found.</p>
            ) : (
              <div className="table-container">
                <table className="applications-table">
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Job Role</th>
                      <th>Applied Date</th>
                      <th>Status</th>
                      <th>Notes</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {sortedApplications.map((app) => (
                      <tr key={app._id}>
                        <td className="company-name">{app.company}</td>
                        <td>{app.role}</td>

                        <td>
                          {app.appliedDate
                            ? new Date(app.appliedDate).toLocaleDateString('en-GB')
                            : '-'}
                        </td>

                        <td>
                          <span className={getStatusClass(app.status)}>
                            {app.status}
                          </span>
                        </td>

                        <td>
                          <button
                            className="view-notes-button"
                            onClick={() => setSelectedNotes(app)}
                          >
                            View Notes
                          </button>
                        </td>

                        <td className="action-buttons">
                          <button onClick={() => handleEdit(app)}>
                            Edit
                          </button>

                          <button onClick={() => handleDelete(app._id)}>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Notes Popup */}
      {selectedNotes && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedNotes(null)}
        >
          <div
            className="notes-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Application Notes</h2>

              <button
                className="close-modal"
                onClick={() => setSelectedNotes(null)}
              >
                ×
              </button>
            </div>

            <h3>{selectedNotes.company}</h3>
            <p className="modal-role">{selectedNotes.role}</p>

            <div className="notes-content">
              {selectedNotes.notes?.trim()
                ? selectedNotes.notes
                : 'No notes available for this application.'}
            </div>

            <button
              className="modal-close-button"
              onClick={() => setSelectedNotes(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

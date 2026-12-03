import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  Calendar,
  CheckCircle2,
  LogOut,
  MapPin,
  Plus,
  Trash2,
  Users
} from 'lucide-react';
import { EVENTS_DATA, findEventBySlug } from '../data/eventsData';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ZeroShotIllustration from '../components/illustrations/ZeroShotIllustration';
import SpectelepathyIllustration from '../components/illustrations/SpectelepathyIllustration';
import AutoOpsIllustration from '../components/illustrations/AutoOpsIllustration';

const ILLUSTRATIONS = {
  'zero-shot': ZeroShotIllustration,
  spectelepathy: SpectelepathyIllustration,
  autoops: AutoOpsIllustration
};

export default function EventRegistrationPage() {
  const { eventSlug } = useParams();
  const navigate = useNavigate();
  const { user, loading, logout, setSelectedEventSlug } = useAuth();

  const event = useMemo(() => findEventBySlug(eventSlug) || EVENTS_DATA[0], [eventSlug]);
  const Illustration = ILLUSTRATIONS[event.slug] || ZeroShotIllustration;

  const [myRegistrations, setMyRegistrations] = useState([]);
  const [loadingRegs, setLoadingRegs] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Form state
  const [teamName, setTeamName] = useState('');
  const [phone, setPhone] = useState('');
  const [college, setCollege] = useState('');
  const [department, setDepartment] = useState('CSE');
  const [yearOfStudy, setYearOfStudy] = useState('3rd Year');
  const [experienceLevel, setExperienceLevel] = useState('Intermediate');
  const [projectIdea, setProjectIdea] = useState('');
  const [teamMembers, setTeamMembers] = useState([]);

  // Redirect unauthenticated users back to Auth preserving selected event
  useEffect(() => {
    setSelectedEventSlug(event.slug);
    if (!loading && !user) {
      navigate(`/auth?event=${encodeURIComponent(event.slug)}`, {
        replace: true,
        state: { eventSlug: event.slug, eventTitle: event.title }
      });
    }
  }, [loading, user, event.slug, event.title, navigate, setSelectedEventSlug]);

  // Pre-fill user profile info & initialize minimum required teammates
  useEffect(() => {
    if (user) {
      setPhone((prev) => prev || user.phone || '');
      setCollege((prev) => prev || user.college || '');
      setDepartment((prev) => prev || user.department || 'CSE');
      setYearOfStudy((prev) => prev || user.yearOfStudy || '3rd Year');
    }
  }, [user]);

  useEffect(() => {
    const requiredExtra = Math.max(0, event.teamMin - 1);
    setTeamMembers(
      Array.from({ length: requiredExtra }, () => ({ name: '', email: '' }))
    );
    setError('');
  }, [event.slug, event.teamMin]);

  const fetchMyRegistrations = async () => {
    if (!user) return;
    setLoadingRegs(true);
    try {
      const data = await api.getMyRegistrations();
      setMyRegistrations(data.registrations || []);
    } catch {
      // handled gracefully
    } finally {
      setLoadingRegs(false);
    }
  };

  useEffect(() => {
    fetchMyRegistrations();
  }, [user]);

  const activeRegistration = myRegistrations.find((r) => r.eventSlug === event.slug) || null;
  const maxExtraMembers = Math.max(0, event.teamMax - 1);
  const minExtraMembers = Math.max(0, event.teamMin - 1);

  const handleAddMember = () => {
    if (teamMembers.length < maxExtraMembers) {
      setTeamMembers([...teamMembers, { name: '', email: '' }]);
    }
  };

  const handleRemoveMember = (idx) => {
    if (teamMembers.length > minExtraMembers) {
      setTeamMembers(teamMembers.filter((_, i) => i !== idx));
    }
  };

  const handleMemberChange = (idx, field, value) => {
    setTeamMembers(
      teamMembers.map((m, i) => (i === idx ? { ...m, [field]: value } : m))
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!/^[0-9+\-\s]{7,18}$/.test(phone.trim())) {
      setError('Please enter a valid contact phone number.');
      return;
    }
    if (college.trim().length < 2) {
      setError('Please enter your college or institution name.');
      return;
    }
    if (department.trim().length < 2) {
      setError('Please enter your department.');
      return;
    }

    const filledMembers = teamMembers.filter((m) => m.name.trim().length > 0);
    const totalParticipants = 1 + filledMembers.length;
    if (totalParticipants < event.teamMin || totalParticipants > event.teamMax) {
      setError(
        `${event.title} requires ${event.teamMin} to ${event.teamMax} participants total (including you).`
      );
      return;
    }
    if ((event.teamMin > 1 || filledMembers.length > 0) && teamName.trim().length < 2) {
      setError('Please enter a team name.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.createRegistration({
        eventSlug: event.slug,
        teamName: teamName.trim(),
        teamMembers: filledMembers,
        phone: phone.trim(),
        college: college.trim(),
        department: department.trim(),
        yearOfStudy,
        experienceLevel,
        projectIdea: projectIdea.trim()
      });
      setMyRegistrations((prev) => [res.registration, ...prev]);
    } catch (err) {
      setError(err.message || 'Could not complete registration.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelRegistration = async (id) => {
    try {
      await api.deleteRegistration(id);
      setMyRegistrations((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      setError(err.message || 'Could not cancel registration.');
    }
  };

  if (loading || !user) {
    return (
      <div className="subpage-shell" style={{ display: 'grid', placeItems: 'center' }}>
        <p style={{ fontFamily: 'var(--font-mono)', color: '#ffffff' }}>
          Verifying WebSling 2026 session...
        </p>
      </div>
    );
  }

  return (
    <div className="subpage-shell">
      <div className="subpage-topbar">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="back-link-btn" onClick={() => navigate('/')}>
            <ArrowLeft size={16} />
            <span>Home</span>
          </button>
          {EVENTS_DATA.map((ev) => (
            <button
              key={ev.slug}
              type="button"
              className="back-link-btn"
              style={{
                borderColor: ev.slug === event.slug ? '#ff1e42' : undefined,
                background: ev.slug === event.slug ? 'rgba(225, 29, 72, 0.24)' : undefined
              }}
              onClick={() => navigate(`/register/${ev.slug}`)}
            >
              {ev.title}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className="selected-event-pill">
            <span>{user.fullName}</span>
          </span>
          <button
            type="button"
            className="back-link-btn"
            onClick={() => {
              logout();
              navigate(`/auth?event=${encodeURIComponent(event.slug)}`);
            }}
          >
            <LogOut size={15} />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      <motion.div
        className="reg-layout"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        {/* Left: Event Info & Rules */}
        <aside className="reg-event-summary">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span className="event-number-pill" style={{ border: '1px solid #e11d48' }}>
              {event.code}
            </span>
            <span className="event-track-badge">{event.badge}</span>
          </div>

          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800 }}>
            {event.title}
          </h1>
          <p style={{ color: '#cbd5e1', marginTop: 6, marginBottom: 18 }}>{event.description}</p>

          <div className="event-illustration-box" style={{ height: 185, marginBottom: 20 }}>
            <Illustration />
          </div>

          <div style={{ display: 'grid', gap: 10, fontSize: '0.9rem', color: '#e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Users size={16} color="#ff1e42" />
              <span>
                Team Size:{' '}
                <strong>
                  {event.teamMin === event.teamMax
                    ? `${event.teamMin} Member`
                    : `${event.teamMin}–${event.teamMax} Members`}
                </strong>
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Calendar size={16} color="#ff1e42" />
              <span>Schedule: <strong>{event.timing}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <MapPin size={16} color="#ff1e42" />
              <span>Venue: <strong>{event.venue}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Award size={16} color="#ff1e42" />
              <span>Prize Pool: <strong>{event.prizePool}</strong></span>
            </div>
          </div>

          <h3
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#ff1e42',
              marginTop: 22
            }}
          >
            Event Guidelines
          </h3>
          <ul className="reg-rules-list">
            {event.rules.map((rule) => (
              <li key={rule}>
                <CheckCircle2 size={16} color="#ff1e42" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* Right: Registration Form or Confirmed Ticket */}
        <section>
          {loadingRegs ? (
            <div className="reg-form-card">
              <p>Loading your registration status...</p>
            </div>
          ) : activeRegistration ? (
            <div className="ticket-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#34d399', marginBottom: 8 }}>
                <CheckCircle2 size={22} />
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.85rem' }}>
                  REGISTRATION CONFIRMED
                </span>
              </div>

              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 800 }}>
                {activeRegistration.eventCode} — {activeRegistration.eventTitle}
              </h2>
              <p style={{ color: '#cbd5e1', marginTop: 4 }}>
                Present this WebSling 2026 Cyber Pass at the venue check-in desk.
              </p>

              <div className="ticket-code-box">{activeRegistration.ticketCode}</div>

              <div style={{ display: 'grid', gap: 8, fontSize: '0.92rem', color: '#e2e8f0' }}>
                <div>
                  <strong>Lead Participant:</strong> {user.fullName} ({user.email})
                </div>
                {activeRegistration.teamName && (
                  <div>
                    <strong>Team Name:</strong> {activeRegistration.teamName}
                  </div>
                )}
                {activeRegistration.teamMembers?.length > 0 && (
                  <div>
                    <strong>Teammates:</strong>{' '}
                    {activeRegistration.teamMembers.map((m) => m.name).join(', ')}
                  </div>
                )}
                <div>
                  <strong>Institution:</strong> {activeRegistration.college} ({activeRegistration.department},{' '}
                  {activeRegistration.yearOfStudy})
                </div>
                <div>
                  <strong>Venue:</strong> {activeRegistration.eventVenue}
                </div>
                <div>
                  <strong>Timing:</strong> {activeRegistration.eventTiming}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 22 }}>
                <button type="button" className="btn-primary-red" style={{ flex: 1 }} onClick={() => navigate('/')}>
                  Explore Other Events
                </button>
                <button
                  type="button"
                  className="back-link-btn"
                  onClick={() => handleCancelRegistration(activeRegistration.id)}
                >
                  <Trash2 size={15} />
                  <span>Cancel Entry</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="reg-form-card">
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 800 }}>
                {event.title} Registration Form
              </h2>
              <p style={{ color: '#475569', fontSize: '0.92rem', marginTop: 4, marginBottom: 20 }}>
                Registering as <strong>{user.fullName}</strong> ({user.email})
              </p>

              {error && (
                <div className="status-banner status-banner--error" role="alert">
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid-2">
                  <div className="field-group">
                    <label className="field-label" htmlFor="reg-phone">
                      Phone Number *
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      className="field-input"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label" htmlFor="reg-college">
                      College / Institution *
                    </label>
                    <input
                      id="reg-college"
                      type="text"
                      className="field-input"
                      placeholder="Engineering College"
                      value={college}
                      onChange={(e) => setCollege(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="field-group">
                    <label className="field-label" htmlFor="reg-dept">
                      Department *
                    </label>
                    <input
                      id="reg-dept"
                      type="text"
                      className="field-input"
                      placeholder="CSE / AI&DS / IT"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      required
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label" htmlFor="reg-year">
                      Year of Study *
                    </label>
                    <select
                      id="reg-year"
                      className="field-select"
                      value={yearOfStudy}
                      onChange={(e) => setYearOfStudy(e.target.value)}
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                      <option value="Postgraduate">Postgraduate</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="field-group">
                    <label className="field-label" htmlFor="reg-team-name">
                      Team Name {event.teamMin > 1 ? '*' : '(Optional for solo)'}
                    </label>
                    <input
                      id="reg-team-name"
                      type="text"
                      className="field-input"
                      placeholder="e.g., SpiderDevs"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label" htmlFor="reg-exp">
                      Experience Level
                    </label>
                    <select
                      id="reg-exp"
                      className="field-select"
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                {maxExtraMembers > 0 && (
                  <div className="field-group">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 6
                      }}
                    >
                      <span className="field-label">
                        Teammates ({teamMembers.length} / {maxExtraMembers} max)
                      </span>
                      {teamMembers.length < maxExtraMembers && (
                        <button type="button" className="btn-outline-dark" onClick={handleAddMember}>
                          <Plus size={14} />
                          <span>Add Teammate</span>
                        </button>
                      )}
                    </div>

                    {teamMembers.map((member, idx) => (
                      <div key={idx} className="teammate-row">
                        <input
                          type="text"
                          className="field-input"
                          placeholder={`Teammate ${idx + 1} Name *`}
                          value={member.name}
                          onChange={(e) => handleMemberChange(idx, 'name', e.target.value)}
                        />
                        <input
                          type="email"
                          className="field-input"
                          placeholder="Teammate Email (optional)"
                          value={member.email}
                          onChange={(e) => handleMemberChange(idx, 'email', e.target.value)}
                        />
                        {teamMembers.length > minExtraMembers && (
                          <button
                            type="button"
                            className="btn-outline-dark"
                            aria-label={`Remove teammate ${idx + 1}`}
                            onClick={() => handleRemoveMember(idx)}
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="field-group">
                  <label className="field-label" htmlFor="reg-idea">
                    Tech Stack / Idea Note (Optional)
                  </label>
                  <textarea
                    id="reg-idea"
                    rows={3}
                    className="field-textarea"
                    placeholder="Share your preferred frameworks, tools, or approach..."
                    value={projectIdea}
                    onChange={(e) => setProjectIdea(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn-primary-red" disabled={submitting}>
                  {submitting ? 'Generating Event Pass...' : `Confirm ${event.title} Registration`}
                </button>
              </form>
            </div>
          )}

          {/* Show other active registrations by this user */}
          {myRegistrations.length > 0 && (
            <div
              style={{
                marginTop: 22,
                background: '#101017',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: 16,
                padding: 18,
                color: '#e2e8f0'
              }}
            >
              <h4
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  textTransform: 'uppercase',
                  color: '#ff1e42',
                  marginBottom: 10
                }}
              >
                Your Registered Events ({myRegistrations.length})
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {myRegistrations.map((reg) => (
                  <button
                    key={reg.id}
                    type="button"
                    className="back-link-btn"
                    onClick={() => navigate(`/register/${reg.eventSlug}`)}
                  >
                    <span>
                      {reg.eventTitle} • {reg.ticketCode}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      </motion.div>
    </div>
  );
}

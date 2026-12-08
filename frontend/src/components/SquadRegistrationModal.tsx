import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import SpiderLogo from './SpiderLogo';

export interface SquadEventTrack {
  slug: string;
  code: string;
  title: string;
  titleFirst?: string;
  titleSecond?: string;
  yearLabel: string;
  maxMembers: number;
}

export interface FlatExcelSquadPayload {
  track: string;
  teamName: string;
  leaderName: string;
  leaderRegNo: string;
  leaderEmail: string;
  department: string;
  year: string;
  section: string;
  member1Name: string;
  member1RegNo: string;
  member1Email: string;
  member2Name: string;
  member2RegNo: string;
  member2Email: string;
}

interface SquadRegistrationModalProps {
  track: SquadEventTrack;
  onClose: () => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REG_NO_RE = /^[A-Z0-9]{4,20}$/;

export default function SquadRegistrationModal({
  track,
  onClose
}: SquadRegistrationModalProps) {
  const { user } = useAuth();

  const hasMember2 = track.maxMembers >= 3;
  const fixedTotalMembers = hasMember2 ? 3 : 2;
  const lockedGoogleEmail = user?.email || '';

  // Squad Info
  const [teamName, setTeamName] = useState<string>('');

  // Team Leader Credentials
  const [leaderName, setLeaderName] = useState<string>(user?.name || user?.fullName || '');
  const [leaderRegNo, setLeaderRegNo] = useState<string>('');
  const [leaderEmail, setLeaderEmail] = useState<string>(lockedGoogleEmail);
  const [department, setDepartment] = useState<string>(user?.department || 'CSE');
  const [section, setSection] = useState<string>('B');

  // Member 1 Credentials (always shown)
  const [member1Name, setMember1Name] = useState<string>('');
  const [member1RegNo, setMember1RegNo] = useState<string>('');
  const [member1Email, setMember1Email] = useState<string>('');

  // Member 2 Credentials (shown only for 2nd Year & 3rd Year tracks)
  const [member2Name, setMember2Name] = useState<string>('');
  const [member2RegNo, setMember2RegNo] = useState<string>('');
  const [member2Email, setMember2Email] = useState<string>('');

  const [regError, setRegError] = useState<string>('');
  const [regSuccess, setRegSuccess] = useState<FlatExcelSquadPayload | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleTeamSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRegError('');

    const cleanTeamName = teamName.trim();
    const cleanLeaderName = leaderName.trim();
    const cleanLeaderRegNo = leaderRegNo.trim().toUpperCase();
    const cleanLeaderEmail = (lockedGoogleEmail || leaderEmail).trim().toLowerCase();

    const cleanM1Name = member1Name.trim();
    const cleanM1RegNo = member1RegNo.trim().toUpperCase();
    const cleanM1Email = member1Email.trim().toLowerCase();

    const cleanM2Name = member2Name.trim();
    const cleanM2RegNo = member2RegNo.trim().toUpperCase();
    const cleanM2Email = member2Email.trim().toLowerCase();

    if (!cleanTeamName) {
      setRegError('Please enter your Team Name.');
      return;
    }

    if (!cleanLeaderName || !cleanLeaderRegNo || !cleanLeaderEmail || !department || !section) {
      setRegError('Please complete all required Team Leader credentials.');
      return;
    }

    if (!REG_NO_RE.test(cleanLeaderRegNo)) {
      setRegError('Team Leader Register Number must be 4–20 alphanumeric characters (e.g., 731524104001).');
      return;
    }

    if (!EMAIL_RE.test(cleanLeaderEmail)) {
      setRegError('Please enter a valid Team Leader Email Address.');
      return;
    }

    if (!cleanM1Name || !cleanM1RegNo || !cleanM1Email) {
      setRegError('Please complete all required Member 1 credentials.');
      return;
    }

    if (!REG_NO_RE.test(cleanM1RegNo)) {
      setRegError('Member 1 Register Number must be 4–20 alphanumeric characters.');
      return;
    }

    if (!EMAIL_RE.test(cleanM1Email)) {
      setRegError('Please enter a valid Member 1 Email Address.');
      return;
    }

    if (hasMember2) {
      if (!cleanM2Name || !cleanM2RegNo || !cleanM2Email) {
        setRegError('Please complete all required Member 2 credentials.');
        return;
      }

      if (!REG_NO_RE.test(cleanM2RegNo)) {
        setRegError('Member 2 Register Number must be 4–20 alphanumeric characters.');
        return;
      }

      if (!EMAIL_RE.test(cleanM2Email)) {
        setRegError('Please enter a valid Member 2 Email Address.');
        return;
      }
    }

    // Duplicate Register Number guard across squad
    const regNos = [cleanLeaderRegNo, cleanM1RegNo, ...(hasMember2 ? [cleanM2RegNo] : [])];
    if (new Set(regNos).size !== regNos.length) {
      setRegError('Duplicate Register Number detected. Every squad member must have a unique Register Number.');
      return;
    }

    // Duplicate Email guard across squad
    const emails = [cleanLeaderEmail, cleanM1Email, ...(hasMember2 ? [cleanM2Email] : [])];
    if (new Set(emails).size !== emails.length) {
      setRegError('Duplicate Email Address detected. Every squad member must have a unique Email Address.');
      return;
    }

    setSubmitting(true);

    const payload: FlatExcelSquadPayload = {
      track: `${track.code} – ${track.title}`,
      teamName: cleanTeamName,
      leaderName: cleanLeaderName,
      leaderRegNo: cleanLeaderRegNo,
      leaderEmail: cleanLeaderEmail,
      department,
      year: track.yearLabel,
      section,
      member1Name: cleanM1Name,
      member1RegNo: cleanM1RegNo,
      member1Email: cleanM1Email,
      member2Name: hasMember2 ? cleanM2Name : '-',
      member2RegNo: hasMember2 ? cleanM2RegNo : '-',
      member2Email: hasMember2 ? cleanM2Email : '-'
    };

    try {
      const scriptUrl = import.meta.env.VITE_APPS_SCRIPT_URL || '';
      const isConfiguredUrl =
        Boolean(scriptUrl) && !scriptUrl.includes('your-deployment-id');

      if (isConfiguredUrl) {
        const response = await fetch(scriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });

        const data = (await response.json().catch(() => null)) as
          | { status?: string; message?: string }
          | null;

        if (!response.ok || data?.status === 'error') {
          setRegError(
            data?.message || 'Spreadsheet script returned an error. Please check your Apps Script deployment.'
          );
          return;
        }
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 650));
      }
      setRegSuccess(payload);
    } catch {
      setRegError(
        'Could not save to spreadsheet. Verify the Apps Script Web App is deployed with "Anyone" access and a valid Spreadsheet ID.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="squad-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="squad-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        className="squad-modal-card"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.96 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="squad-modal-header">
          <div className="squad-modal-head-left">
            <SpiderLogo size={54} variant="hero" />
            <div>
              <p className="squad-modal-kicker">WEBSLING 2026 • SQUAD REGISTRATION</p>
              <h2 id="squad-modal-title" className="squad-modal-title">
                {(track.titleFirst || track.title).toUpperCase()}{' '}
                {track.titleSecond && <span>{track.titleSecond.toUpperCase()}</span>}
              </h2>
              <div className="squad-modal-badges">
                <span className="squad-badge-dark">{track.yearLabel}</span>
                <span className="squad-badge-red">
                  Fixed {fixedTotalMembers} Members (Leader + {fixedTotalMembers - 1}{' '}
                  {fixedTotalMembers - 1 === 1 ? 'Member' : 'Members'})
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="squad-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {regSuccess ? (
          <div className="squad-success-box">
            <div className="squad-success-check">✓</div>
            <p className="squad-modal-kicker">REGISTRATION CONFIRMED</p>
            <h3 className="squad-modal-title">
              Squad &ldquo;{regSuccess.teamName}&rdquo; Locked In!
            </h3>
            <p className="auth-gate-subtitle" style={{ marginTop: 0, textAlign: 'center' }}>
              Registered for <strong>{regSuccess.track}</strong> with{' '}
              <strong>{fixedTotalMembers}</strong> fixed squad members. Your details have been
              recorded in the event spreadsheet.
            </p>
            <button
              type="button"
              className="auth-gate-submit-btn"
              style={{ maxWidth: 220, background: '#0f1115', marginTop: 8 }}
              onClick={onClose}
            >
              Back to Events
            </button>
          </div>
        ) : (
          <form onSubmit={handleTeamSubmit} className="squad-form" noValidate>
            {/* Squad Info */}
            <div className="auth-gate-field">
              <label className="auth-gate-label" htmlFor="squad-team-name">
                Team Name *
              </label>
              <input
                id="squad-team-name"
                type="text"
                className="auth-gate-input"
                placeholder="e.g., WebSlingers CSE"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                required
              />
            </div>

            {/* Section 01: Team Leader Credentials */}
            <div className="squad-section-box">
              <div className="squad-section-head">
                <span className="squad-section-title">01 • Team Leader Credentials</span>
                <span className="squad-verified-pill">Verified Lead</span>
              </div>

              <div className="squad-grid-2">
                <div className="auth-gate-field">
                  <label className="auth-gate-label" htmlFor="squad-leader-name">
                    Full Name *
                  </label>
                  <input
                    id="squad-leader-name"
                    type="text"
                    className="auth-gate-input"
                    placeholder="Peter Parker"
                    value={leaderName}
                    onChange={(e) => setLeaderName(e.target.value)}
                    required
                  />
                </div>

                <div className="auth-gate-field">
                  <label className="auth-gate-label" htmlFor="squad-leader-reg">
                    Register Number *
                  </label>
                  <input
                    id="squad-leader-reg"
                    type="text"
                    className="auth-gate-input"
                    style={{ textTransform: 'uppercase' }}
                    placeholder="731524104001"
                    value={leaderRegNo}
                    onChange={(e) =>
                      setLeaderRegNo(e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase())
                    }
                    required
                  />
                </div>

                <div className="auth-gate-field squad-col-span-2">
                  <label className="auth-gate-label" htmlFor="squad-leader-email">
                    Email Address *
                  </label>
                  <input
                    id="squad-leader-email"
                    type="email"
                    readOnly={Boolean(lockedGoogleEmail)}
                    className={`auth-gate-input${
                      lockedGoogleEmail ? ' squad-input-readonly' : ''
                    }`}
                    placeholder="leader@college.edu"
                    value={lockedGoogleEmail || leaderEmail}
                    onChange={(e) => setLeaderEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="auth-gate-field">
                  <label className="auth-gate-label" htmlFor="squad-leader-dept">
                    Department *
                  </label>
                  <select
                    id="squad-leader-dept"
                    className="auth-gate-input"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    required
                  >
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="AI&DS">AI&DS</option>
                    <option value="ECE">ECE</option>
                    <option value="EEE">EEE</option>
                    <option value="MECH">MECH</option>
                  </select>
                </div>

                <div className="squad-grid-2">
                  <div className="auth-gate-field">
                    <label className="auth-gate-label" htmlFor="squad-leader-year">
                      Year *
                    </label>
                    <input
                      id="squad-leader-year"
                      type="text"
                      readOnly
                      value={track.yearLabel}
                      className="auth-gate-input squad-input-readonly"
                      required
                    />
                  </div>

                  <div className="auth-gate-field">
                    <label className="auth-gate-label" htmlFor="squad-leader-sec">
                      Section *
                    </label>
                    <select
                      id="squad-leader-sec"
                      className="auth-gate-input"
                      value={section}
                      onChange={(e) => setSection(e.target.value)}
                      required
                    >
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                      <option value="D">D</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 02: Member 1 Credentials (Always Shown) */}
            <div className="squad-member-card">
              <div className="squad-section-head">
                <span className="squad-section-title" style={{ color: '#d91b38' }}>
                  02 • Member 1 Credentials
                </span>
                <span className="squad-verified-pill">Required</span>
              </div>

              <div className="squad-grid-3">
                <div className="auth-gate-field">
                  <label className="auth-gate-label" htmlFor="member1-name">
                    Member 1 Full Name *
                  </label>
                  <input
                    id="member1-name"
                    type="text"
                    className="auth-gate-input"
                    placeholder="Ned Leeds"
                    value={member1Name}
                    onChange={(e) => setMember1Name(e.target.value)}
                    required
                  />
                </div>

                <div className="auth-gate-field">
                  <label className="auth-gate-label" htmlFor="member1-reg">
                    Member 1 Register Number *
                  </label>
                  <input
                    id="member1-reg"
                    type="text"
                    className="auth-gate-input"
                    style={{ textTransform: 'uppercase' }}
                    placeholder="731524104002"
                    value={member1RegNo}
                    onChange={(e) =>
                      setMember1RegNo(e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase())
                    }
                    required
                  />
                </div>

                <div className="auth-gate-field">
                  <label className="auth-gate-label" htmlFor="member1-email">
                    Member 1 Email Address *
                  </label>
                  <input
                    id="member1-email"
                    type="email"
                    className="auth-gate-input"
                    placeholder="member1@college.edu"
                    value={member1Email}
                    onChange={(e) => setMember1Email(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Section 03: Member 2 Credentials (2nd Year & 3rd Year Only) */}
            {hasMember2 && (
              <div className="squad-member-card">
                <div className="squad-section-head">
                  <span className="squad-section-title" style={{ color: '#d91b38' }}>
                    03 • Member 2 Credentials
                  </span>
                  <span className="squad-verified-pill">Required</span>
                </div>

                <div className="squad-grid-3">
                  <div className="auth-gate-field">
                    <label className="auth-gate-label" htmlFor="member2-name">
                      Member 2 Full Name *
                    </label>
                    <input
                      id="member2-name"
                      type="text"
                      className="auth-gate-input"
                      placeholder="MJ Watson"
                      value={member2Name}
                      onChange={(e) => setMember2Name(e.target.value)}
                      required
                    />
                  </div>

                  <div className="auth-gate-field">
                    <label className="auth-gate-label" htmlFor="member2-reg">
                      Member 2 Register Number *
                    </label>
                    <input
                      id="member2-reg"
                      type="text"
                      className="auth-gate-input"
                      style={{ textTransform: 'uppercase' }}
                      placeholder="731524104003"
                      value={member2RegNo}
                      onChange={(e) =>
                        setMember2RegNo(e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase())
                      }
                      required
                    />
                  </div>

                  <div className="auth-gate-field">
                    <label className="auth-gate-label" htmlFor="member2-email">
                      Member 2 Email Address *
                    </label>
                    <input
                      id="member2-email"
                      type="email"
                      className="auth-gate-input"
                      placeholder="member2@college.edu"
                      value={member2Email}
                      onChange={(e) => setMember2Email(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {regError && (
              <div className="auth-gate-error" role="alert">
                <span>{regError}</span>
              </div>
            )}

            <button type="submit" className="auth-gate-submit-btn" disabled={submitting}>
              {submitting
                ? 'SAVING SQUAD TO SHEET...'
                : `CONFIRM SQUAD REGISTRATION (${fixedTotalMembers} MEMBERS) →`}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}

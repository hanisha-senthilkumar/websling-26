import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { EVENTS_DATA } from '../data/eventsData';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import EventCard from './EventCard';
import SquadRegistrationModal from './SquadRegistrationModal';

const REGISTERED_TRACKS_KEY = 'ws26_registered_tracks';

function readRegisteredTracks() {
  try {
    const raw = sessionStorage.getItem(REGISTERED_TRACKS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function EventsSection() {
  const [events, setEvents] = useState(EVENTS_DATA);
  const [modalTrack, setModalTrack] = useState(null);
  const [registeredTracks, setRegisteredTracks] = useState(readRegisteredTracks);
  const { setSelectedEventSlug } = useAuth();

  useEffect(() => {
    let active = true;
    api
      .getEvents()
      .then((res) => {
        if (active && Array.isArray(res.events) && res.events.length === 3) {
          setEvents(
            res.events.map((ev, idx) => ({
              ...ev,
              ...EVENTS_DATA[idx]
            }))
          );
        }
      })
      .catch(() => {
        // Fallback to EVENTS_DATA
      });
    return () => {
      active = false;
    };
  }, []);

  const handleRegisterClick = (event) => {
    setSelectedEventSlug(event.slug);
    setModalTrack({
      slug: event.slug,
      code: event.code,
      title: event.title,
      titleFirst: event.titleFirst,
      titleSecond: event.titleSecond,
      yearLabel: event.yearLabel || '1st Year',
      maxMembers: event.teamMax || 3
    });
  };

  const handleRegistered = (slug, payload) => {
    setRegisteredTracks((prev) => {
      const next = { ...prev, [slug]: payload.teamName };
      try {
        sessionStorage.setItem(REGISTERED_TRACKS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <section className="events-section-ref" id="events">
      <div className="container">
        <div className="events-grid">
          {events.map((event, index) => (
            <EventCard
              key={event.slug}
              event={event}
              index={index}
              registeredTeamName={registeredTracks[event.slug]}
              onRegister={handleRegisterClick}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {modalTrack && (
          <SquadRegistrationModal
            key={modalTrack.slug}
            track={modalTrack}
            onClose={() => setModalTrack(null)}
            onRegistered={handleRegistered}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

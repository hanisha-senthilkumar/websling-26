import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { EVENTS_DATA } from '../data/eventsData';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import EventCard from './EventCard';
import SquadRegistrationModal from './SquadRegistrationModal';

export default function EventsSection() {
  const [events, setEvents] = useState(EVENTS_DATA);
  const [modalTrack, setModalTrack] = useState(null);
  const { setSelectedEventSlug } = useAuth();

  useEffect(() => {
    let active = true;
    api
      .getEvents()
      .then((res) => {
        if (active && Array.isArray(res.events) && res.events.length === 3) {
          setEvents(
            res.events.map((ev, idx) => ({
              ...EVENTS_DATA[idx],
              ...ev,
              code: EVENTS_DATA[idx].code,
              yearLabel: EVENTS_DATA[idx].yearLabel,
              teamMax: EVENTS_DATA[idx].teamMax,
              titleFirst: EVENTS_DATA[idx].titleFirst,
              titleSecond: EVENTS_DATA[idx].titleSecond,
              variant: EVENTS_DATA[idx].variant,
              dateLabel: EVENTS_DATA[idx].dateLabel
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

  return (
    <section className="events-section-ref" id="events">
      <div className="container">
        <div className="events-grid">
          {events.map((event, index) => (
            <EventCard
              key={event.slug}
              event={event}
              index={index}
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
          />
        )}
      </AnimatePresence>
    </section>
  );
}

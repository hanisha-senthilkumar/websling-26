import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EVENTS_DATA } from '../data/eventsData';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import EventCard from './EventCard';

export default function EventsSection() {
  const [events, setEvents] = useState(EVENTS_DATA);
  const navigate = useNavigate();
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

  // Always navigate to Authentication page first preserving selected event
  const handleRegisterClick = (event) => {
    setSelectedEventSlug(event.slug);
    navigate(`/auth?event=${encodeURIComponent(event.slug)}`, {
      state: { eventSlug: event.slug, eventTitle: event.title }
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
    </section>
  );
}

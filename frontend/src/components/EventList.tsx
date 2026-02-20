import { Event } from "../data/events";
import EventCard from './EventCard';

interface EventListProps {
  events: Event[];
}

export function EventList({ events }: EventListProps) {
  if (!events || events.length === 0) {
    return <p>No events available.</p>;
  }

  return (
    <div className="event-list" style={{ 
      display: 'flex', 
      flexWrap: 'wrap', 
      justifyContent: 'center', 
      gap: '20px' 
    }}>
      {events.map((event) => (
        /* The width: '40%' ensures two items fit on one row */
        <div key={event.id} style={{ width: '40%', minWidth: '300px' }}>
          <EventCard event={event} />
        </div>
      ))}
    </div>
  );
}
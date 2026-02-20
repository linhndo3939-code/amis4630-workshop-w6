import TicketCounter from './TicketCounter';

// Updated interface to use 'title' to match your data
interface Event {
  id: number;
  title: string; 
  date: string;
  location: string;
  price: number;
  category: string;
}

const EventCard = ({ event }: { event: Event }) => {
  return (
    <div style={{ 
      border: '2px solid #ba0000', // OSU Red
      padding: '15px', 
      margin: '10px', 
      borderRadius: '8px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      textAlign: 'left'
    }}>
      <h2 style={{ color: '#ba0000', margin: '0 0 10px 0' }}>{event.title}</h2>
      <p><strong>Date:</strong> {event.date}</p>
      <p><strong>Venue:</strong> {event.location}</p>
      <p><strong>Category:</strong> {event.category}</p>
      <p><strong>Price:</strong> {event.price === 0 ? 'Free' : `$${event.price}`}</p>

      {/* This adds the +/- buttons to every single card */}
      <TicketCounter eventTitle={event.title} maxTickets={5} />
    </div>
  );
};

export default EventCard;
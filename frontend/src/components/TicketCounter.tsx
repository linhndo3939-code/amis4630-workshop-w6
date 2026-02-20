import { useState } from 'react';

// Added props for eventTitle and maxTickets per the PDF
const TicketCounter = ({ eventTitle, maxTickets }: { eventTitle: string, maxTickets: number }) => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#eeeeee', borderRadius: '5px' }}>
      {/* Requirement: Show message when count > 0 */}
      {count > 0 && (
        <p style={{ color: 'green', fontWeight: 'bold' }}>
          {count} tickets selected for {eventTitle}.
        </p>
      )}
      
      <p>Tickets: {count}</p>
      
      {/* Requirement: Don't go above maxTickets */}
      <button onClick={() => setCount(count < maxTickets ? count + 1 : count)}>+</button>
      
      {/* Requirement: Don't go below 0 */}
      <button onClick={() => setCount(count > 0 ? count - 1 : 0)} style={{ marginLeft: '5px' }}>-</button>
    </div>
  );
};

export default TicketCounter;
// src/components/EventLog.jsx
export default function EventLog({ events }) {
  if (!events.length) {
    return (
      <div className="event-log">
        <div className="event-log-header">Event Log</div>
        <p className="event-log-empty">Game events will appear here.</p>
      </div>
    );
  }

  return (
    <div className="event-log">
      <div className="event-log-header">Event Log</div>
      <ul>
        {events
          .slice()
          .reverse()
          .map((evt) => (
            <li key={evt.id} className="event-log-item">
              <span className="event-time">{evt.time}</span>
              <span className="event-text">{evt.text}</span>
            </li>
          ))}
      </ul>
    </div>
  );
}

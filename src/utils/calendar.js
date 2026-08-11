export const downloadICSFile = (event) => {
  const startDateStr = event.date.replace(/-/g, '') + 'T100000Z';
  const endDateStr = event.date.replace(/-/g, '') + 'T170000Z';

  const icsData = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Campus Event Discovery Portal//EN',
    'BEGIN:VEVENT',
    `UID:evt-${event.id}@campus.edu`,
    `DTSTAMP:${new Date().toISOString().replace(/-|:|\.\d+/g, '')}`,
    `DTSTART:${startDateStr}`,
    `DTEND:${endDateStr}`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.description.replace(/\n/g, ' ')}`,
    `LOCATION:${event.venue}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${event.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const getGoogleCalendarUrl = (event) => {
  const title = encodeURIComponent(event.title);
  const details = encodeURIComponent(`${event.description}\n\nVenue: ${event.venue}\nOrganizer: ${event.organizerName}`);
  const location = encodeURIComponent(event.venue);
  const dateStr = event.date.replace(/-/g, '');
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${dateStr}T100000Z/${dateStr}T170000Z`;
};

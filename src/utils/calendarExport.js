function generateICS(session) {
  const eventDate = session.date.replace(/-/g, '');
  const startTime = '190000';
  const endTime = '210000';

  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//UVic Volleyball//Volleyball Organizer//EN
CALSCALE:GREGORIAN
BEGIN:VEVENT
DTSTART:${eventDate}T${startTime}Z
DTEND:${eventDate}T${endTime}Z
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
UID:${session.id}@volleyball-organizer.local
CREATED:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DESCRIPTION:UVic Volleyball Session\\nSignups: ${session.signedUpPlayers.length} players
LAST-MODIFIED:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
LOCATION:${session.location}
SUMMARY:UVic Volleyball - ${new Date(session.date).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })}
STATUS:CONFIRMED
SEQUENCE:0
END:VEVENT
END:VCALENDAR`;

  return icsContent;
}

function downloadICS(session) {
  const icsContent = generateICS(session);
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `volleyball-${session.date}.ics`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function getGoogleCalendarLink(session) {
  const startDate = session.date.replace(/-/g, '');
  const endDate = session.date.replace(/-/g, '');
  const title = `UVic Volleyball - ${new Date(session.date).toLocaleDateString()}`;
  const details = `${session.signedUpPlayers.length} players signed up`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${startDate}T190000/${endDate}T210000`,
    location: session.location,
    details,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function getAppleCalendarLink(session) {
  const icsContent = generateICS(session);
  const encoded = encodeURIComponent(icsContent);
  return `webcal://calendar.apple.com/subscribe?url=data:text/calendar;base64,${btoa(icsContent)}`;
}

export { generateICS, downloadICS, getGoogleCalendarLink, getAppleCalendarLink };

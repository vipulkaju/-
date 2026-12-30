/**
 * Converts local ISO-like datetime "2027-03-11T09:15:00" into compact ICS format "20270311T091500"
 */
function toCompactDateTime(iso: string): string {
  return iso.replace(/[-:]/g, '').slice(0, 15);
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export interface CalendarEventPayload {
  title: string;
  description: string;
  location: string;
  startISO: string;
  endISO: string;
}

export function buildGoogleCalendarUrl(event: CalendarEventPayload): string {
  const start = toCompactDateTime(event.startISO);
  const end = toCompactDateTime(event.endISO);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${start}/${end}`,
    details: event.description,
    location: event.location,
    ctz: 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(event: CalendarEventPayload, filename: string): void {
  const uid = `${toCompactDateTime(event.startISO)}-${Math.random().toString(36).slice(2, 8)}@wedding-invite`;
  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Gaurang and Priya Wedding//GU//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART;TZID=Asia/Kolkata:${toCompactDateTime(event.startISO)}`,
    `DTEND;TZID=Asia/Kolkata:${toCompactDateTime(event.endISO)}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.ics') ? filename : `${filename}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

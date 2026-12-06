export const WEEKDAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];
export const ALL_DAYS = [...WEEKDAYS, 'SATURDAY'];

export const dayLabel = (day) => day.charAt(0) + day.slice(1, 3).toLowerCase();

export const formatTime = (t) => (t ? t.slice(0, 5) : '');

const PALETTE = ['#2563eb', '#059669', '#d97706', '#7c3aed', '#db2777', '#0891b2', '#65a30d', '#dc2626', '#4f46e5', '#0d9488'];
export const courseColor = (index) => PALETTE[index % PALETTE.length];

export function buildGrid(courses) {
  const entries = [];
  courses.forEach((course, colorIndex) => {
    course.slots.forEach((slot) => entries.push({ course, slot, colorIndex }));
  });

  const hasSaturday = entries.some((e) => e.slot.day === 'SATURDAY');
  const days = hasSaturday ? ALL_DAYS : WEEKDAYS;
  const times = [...new Set(entries.map((e) => e.slot.time))].sort();

  const map = new Map();
  entries.forEach((e) => {
    const key = `${e.slot.day}|${e.slot.time}`;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(e);
  });

  return { days, times, cell: (day, time) => map.get(`${day}|${time}`) || [] };
}

export const facultyNames = (course) =>
  course.faculty.length ? course.faculty.map((f) => f.name).join(', ') : 'TBA';

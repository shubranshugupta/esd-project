import { buildGrid, courseColor, dayLabel, facultyNames, formatTime } from '../utils/timetable';

export default function TimetableGrid({ courses, onSelectCourse }) {
  const { days, times, cell } = buildGrid(courses);

  if (times.length === 0) return null;

  return (
    <div className="grid-wrap">
      <table className="tt-grid">
        <thead>
          <tr>
            <th className="tt-time-col">Time</th>
            {days.map((d) => (
              <th key={d}>{dayLabel(d)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {times.map((time) => (
            <tr key={time}>
              <th className="tt-time-col" scope="row">{formatTime(time)}</th>
              {days.map((day) => {
                const items = cell(day, time);
                const clash = items.length > 1;
                return (
                  <td key={day} className={clash ? 'tt-cell clash' : 'tt-cell'}>
                    {clash && <span className="clash-tag">Clash</span>}
                    {items.map(({ course, slot, colorIndex }) => (
                      <button
                        type="button"
                        key={course.courseId}
                        className="tt-class"
                        style={{ '--accent': courseColor(colorIndex) }}
                        onClick={() => onSelectCourse(course, colorIndex)}
                        title={`${course.courseCode} · ${course.name}`}
                      >
                        <span className="tt-code">{course.courseCode}</span>
                        <span className="tt-name">{course.name}</span>
                        <span className="tt-meta">
                          {slot.room}, Bldg {slot.building}
                        </span>
                        <span className="tt-meta">{facultyNames(course)}</span>
                      </button>
                    ))}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

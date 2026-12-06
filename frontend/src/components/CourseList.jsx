import { courseColor, dayLabel, formatTime } from '../utils/timetable';

export default function CourseList({ courses, onSelectCourse, isAdmin }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Course</th>
            <th className="num">Credits</th>
            <th>Faculty</th>
            <th>Schedule</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {courses.map((c, i) => (
            <tr key={c.courseId}>
              <td>
                <span className="code-chip" style={{ '--accent': courseColor(i) }}>
                  {c.courseCode}
                </span>
              </td>
              <td>{c.name}</td>
              <td className="num">{c.credits}</td>
              <td>
                {c.faculty.length === 0 ? (
                  <span className="muted">Not assigned</span>
                ) : (
                  c.faculty.map((f) => (
                    <div key={f.employeeId}>
                      {f.name}
                      {f.title && <span className="muted"> · {f.title}</span>}
                    </div>
                  ))
                )}
              </td>
              <td>
                {c.slots.length === 0 ? (
                  <span className="tag tag-warn">Not scheduled</span>
                ) : (
                  c.slots.map((s) => (
                    <div key={`${s.day}-${s.time}`} className="slot-line">
                      {dayLabel(s.day)} {formatTime(s.time)}
                      <span className="muted"> · {s.room}, Bldg {s.building}</span>
                    </div>
                  ))
                )}
              </td>
              <td className="actions">
                <button type="button" className="btn btn-small" onClick={() => onSelectCourse(c, i)}>
                  {isAdmin ? 'View students' : 'Details'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

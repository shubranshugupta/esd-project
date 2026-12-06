import { useEffect, useState } from 'react';
import { fetchEnrolledStudents } from '../api/timetableApi';
import { toApiError } from '../api/client';
import { courseColor, dayLabel, facultyNames, formatTime } from '../utils/timetable';
import { EmptyState, ErrorBanner, Loading } from './StatusMessage';

export default function EnrolledStudentsModal({ course, colorIndex, onClose }) {
  const [students, setStudents] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchEnrolledStudents(course.courseId)
      .then((data) => {
        if (!cancelled) setStudents(data);
      })
      .catch((err) => {
        if (cancelled) return;
        setStudents(null);
        setError(toApiError(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [course.courseId, reloadKey]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const retry = () => setReloadKey((k) => k + 1);

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-head" style={{ '--accent': courseColor(colorIndex ?? 0) }}>
          <div>
            <span className="code-chip">{course.courseCode}</span>
            <h2 id="modal-title">{course.name}</h2>
            <p className="muted">
              {course.credits} credits · Faculty: {facultyNames(course)}
            </p>
            <p className="muted">
              {course.slots.length === 0
                ? 'Not scheduled yet'
                : course.slots
                    .map((s) => `${dayLabel(s.day)} ${formatTime(s.time)} (${s.room}, Bldg ${s.building})`)
                    .join(' · ')}
            </p>
          </div>
          <button type="button" className="btn btn-ghost close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="modal-body">
          <h3>
            Enrolled students
            {students && <span className="count">{students.length}</span>}
          </h3>

          {loading && <Loading text="Loading students…" />}

          {!loading && error && (
            <ErrorBanner error={error} onRetry={error.status === 403 ? null : retry} />
          )}

          {!loading && students && students.length === 0 && (
            <EmptyState title="No students enrolled">Nobody has registered for this course yet.</EmptyState>
          )}

          {!loading && students && students.length > 0 && (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Roll number</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Domain</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, i) => (
                    <tr key={s.studentId}>
                      <td className="muted">{i + 1}</td>
                      <td className="mono">{s.rollNumber}</td>
                      <td>{s.name}</td>
                      <td>{s.email}</td>
                      <td>{s.domain ?? <span className="muted">-</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

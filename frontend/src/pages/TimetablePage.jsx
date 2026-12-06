import { useEffect, useState } from 'react';
import { fetchDomains, fetchTimetable } from '../api/timetableApi';
import { toApiError } from '../api/client';
import Navbar from '../components/Navbar';
import DomainSelect from '../components/DomainSelect';
import TimetableGrid from '../components/TimetableGrid';
import CourseList from '../components/CourseList';
import EnrolledStudentsModal from '../components/EnrolledStudentsModal';
import { EmptyState, ErrorBanner, Loading } from '../components/StatusMessage';

export default function TimetablePage({ user, onLogout }) {
  const isAdmin = user.role === 'ADMIN';

  const [domainParam, setDomainParam] = useState(
    () =>
      new URLSearchParams(window.location.search).get('domain') ??
      (isAdmin ? null : user.domainId?.toString() ?? null),
  );

  const [domains, setDomains] = useState([]);
  const [domainsLoading, setDomainsLoading] = useState(true);
  const [domainsError, setDomainsError] = useState(null);
  const [domainsReloadKey, setDomainsReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setDomainsLoading(true);
    setDomainsError(null);
    fetchDomains()
      .then((data) => {
        if (!cancelled) setDomains(data);
      })
      .catch((err) => {
        if (!cancelled) setDomainsError(toApiError(err));
      })
      .finally(() => {
        if (!cancelled) setDomainsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [domainsReloadKey]);

  const [timetable, setTimetable] = useState(null);
  const [ttLoading, setTtLoading] = useState(false);
  const [ttError, setTtError] = useState(null);
  const [ttReloadKey, setTtReloadKey] = useState(0);

  useEffect(() => {
    if (!domainParam) {
      setTimetable(null);
      setTtError(null);
      return;
    }
    let cancelled = false;
    setTtLoading(true);
    setTtError(null);
    fetchTimetable(domainParam)
      .then((data) => {
        if (!cancelled) setTimetable(data);
      })
      .catch((err) => {
        if (cancelled) return;
        setTimetable(null);
        setTtError(toApiError(err));
      })
      .finally(() => {
        if (!cancelled) setTtLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [domainParam, ttReloadKey]);

  const handleDomainChange = (id) => {
    const value = id ? String(id) : null;
    setDomainParam(value);
    window.history.replaceState(null, '', window.location.pathname + (value ? `?domain=${value}` : ''));
  };

  const [selected, setSelected] = useState(null);
  const openCourse = (course, colorIndex) => setSelected({ course, colorIndex });
  const closeModal = () => setSelected(null);

  let stats = null;
  if (timetable) {
    const facultyIds = new Set(timetable.courses.flatMap((c) => c.faculty.map((f) => f.employeeId)));
    stats = {
      courses: timetable.courses.length,
      classes: timetable.courses.reduce((n, c) => n + c.slots.length, 0),
      faculty: facultyIds.size,
      unscheduled: timetable.courses.filter((c) => c.slots.length === 0).length,
    };
  }

  const selectValue = domains.some((d) => String(d.domainId) === domainParam) ? Number(domainParam) : null;

  return (
    <>
      <Navbar user={user} onLogout={onLogout} />
      <main className="page">
        <div className="page-head">
          <div>
            <h1>Course TimeTable</h1>
            <p className="muted">
              {isAdmin
                ? 'Select a domain to see its weekly timetable. Click a class to see the enrolled students.'
                : 'Weekly timetable of your domain with the faculty of every course.'}
            </p>
          </div>

          {domainsLoading ? (
            <Loading text="Loading domains…" />
          ) : domainsError ? (
            <ErrorBanner
              error={domainsError}
              onRetry={domainsError.status === 403 ? null : () => setDomainsReloadKey((k) => k + 1)}
            />
          ) : (
            <DomainSelect
              domains={domains}
              value={selectValue}
              onChange={handleDomainChange}
              locked={!isAdmin}
            />
          )}
        </div>

        {!domainParam && isAdmin && !domainsLoading && !domainsError && (
          <EmptyState title="No domain selected">Choose a domain from the dropdown to view its timetable.</EmptyState>
        )}

        {ttLoading && <Loading text="Loading timetable…" />}

        {!ttLoading && ttError && (
          <ErrorBanner
            error={ttError}
            onRetry={[0, 503].includes(ttError.status) ? () => setTtReloadKey((k) => k + 1) : null}
          />
        )}

        {!ttLoading && timetable && (
          <>
            <section className="summary">
              <div className="summary-title">
                <h2>{timetable.domainName}</h2>
              </div>
              <div className="stat"><span>{stats.courses}</span>courses</div>
              <div className="stat"><span>{stats.classes}</span>classes / week</div>
              <div className="stat"><span>{stats.faculty}</span>faculty</div>
            </section>

            {timetable.courses.length === 0 ? (
              <EmptyState title="No courses for this domain">
                No courses have been offered to {timetable.domainName} yet.
              </EmptyState>
            ) : (
              <>
                <section className="card">
                  <div className="card-head">
                    <h3>Weekly timetable</h3>
                    {stats.classes === 0 && <span className="muted">No course has a schedule yet.</span>}
                  </div>
                  <TimetableGrid courses={timetable.courses} onSelectCourse={openCourse} />
                </section>

                <section className="card">
                  <div className="card-head">
                    <h3>Courses &amp; faculty</h3>
                    {stats.unscheduled > 0 && (
                      <span className="tag tag-warn">{stats.unscheduled} not scheduled</span>
                    )}
                  </div>
                  <CourseList courses={timetable.courses} isAdmin={isAdmin} onSelectCourse={openCourse} />
                </section>
              </>
            )}
          </>
        )}
      </main>

      {selected && (
        <EnrolledStudentsModal course={selected.course} colorIndex={selected.colorIndex} onClose={closeModal} />
      )}
    </>
  );
}

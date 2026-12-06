import { apiGet, apiPost } from './client';

export const fetchMe = () => apiGet('/me');

export const fetchDomains = () => apiGet('/domains');

export const fetchTimetable = (domainId) =>
  apiGet(`/domains/${encodeURIComponent(domainId)}/timetable`);

export const fetchEnrolledStudents = (courseId) =>
  apiGet(`/courses/${encodeURIComponent(courseId)}/students`);

export const logout = () => apiPost('/logout');

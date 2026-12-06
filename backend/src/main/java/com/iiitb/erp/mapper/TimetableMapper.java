package com.iiitb.erp.mapper;

import com.iiitb.erp.dto.*;
import com.iiitb.erp.entity.*;
import org.springframework.stereotype.Component;

import java.time.DayOfWeek;
import java.util.Comparator;
import java.util.List;

@Component
public class TimetableMapper {
    private static final Comparator<SlotDto> SLOT_ORDER = Comparator
            .comparing((SlotDto s) -> dayIndex(s.day()))
            .thenComparing(SlotDto::time);

    public DomainDto toDomainDto(Domain d) {
        return new DomainDto(d.getId(), d.getDisplayName(), d.getProgram(), d.getBatch());
    }

    public TimetableDto toTimetableDto(Domain domain, List<Course> courses) {
        List<CourseTimetableDto> courseDtos = courses.stream()
                .map(this::toCourseTimetableDto)
                .sorted(Comparator.comparing(CourseTimetableDto::courseCode))
                .toList();
        return new TimetableDto(domain.getId(), domain.getDisplayName(), courseDtos);
    }

    public CourseTimetableDto toCourseTimetableDto(Course c) {
        List<FacultyDto> faculty = c.getFaculty().stream()
                .map(this::toFacultyDto)
                .sorted(Comparator.comparing(FacultyDto::name))
                .toList();
        List<SlotDto> slots = c.getSchedules().stream()
                .map(this::toSlotDto)
                .sorted(SLOT_ORDER)
                .toList();
        return new CourseTimetableDto(c.getId(), c.getCourseCode(), c.getName(), c.getCredits(), faculty, slots);
    }

    public FacultyDto toFacultyDto(Employee e) {
        return new FacultyDto(e.getId(), e.getFullName(), e.getTitle(), e.getEmail());
    }

    public SlotDto toSlotDto(CourseSchedule s) {
        return new SlotDto(s.getDay(), s.getTime(), s.getRoom(), s.getBuilding());
    }

    public EnrolledStudentDto toEnrolledStudentDto(Student s) {
        String domain = s.getDomain() == null ? null : s.getDomain().getDisplayName();
        return new EnrolledStudentDto(s.getId(), s.getRollNumber(), s.getFullName(), s.getEmail(), domain);
    }

    private static int dayIndex(String day) {
        try {
            return DayOfWeek.valueOf(day).getValue();
        } catch (IllegalArgumentException | NullPointerException e) {
            return Integer.MAX_VALUE;
        }
    }
}

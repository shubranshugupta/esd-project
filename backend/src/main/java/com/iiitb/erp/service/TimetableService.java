package com.iiitb.erp.service;

import com.iiitb.erp.dto.DomainDto;
import com.iiitb.erp.dto.EnrolledStudentDto;
import com.iiitb.erp.dto.TimetableDto;
import com.iiitb.erp.entity.Course;
import com.iiitb.erp.entity.Domain;
import com.iiitb.erp.exception.ResourceNotFoundException;
import com.iiitb.erp.mapper.TimetableMapper;
import com.iiitb.erp.repository.CourseRepository;
import com.iiitb.erp.repository.DomainRepository;
import com.iiitb.erp.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TimetableService {
    private final DomainRepository domainRepository;
    private final CourseRepository courseRepository;
    private final StudentRepository studentRepository;
    private final TimetableMapper mapper;

    public List<DomainDto> getAllDomains() {
        return domainRepository.findAllByOrderByProgramAscBatchAsc().stream()
                .map(mapper::toDomainDto)
                .toList();
    }

    public DomainDto getDomain(Integer domainId) {
        return mapper.toDomainDto(findDomain(domainId));
    }

    public TimetableDto getDomainTimetable(Integer domainId) {
        Domain domain = findDomain(domainId);
        List<Course> courses = courseRepository.findTimetableByDomain(domainId);
        return mapper.toTimetableDto(domain, courses);
    }

    public List<EnrolledStudentDto> getEnrolledStudents(Integer courseId) {
        if (!courseRepository.existsById(courseId)) {
            throw new ResourceNotFoundException("Course " + courseId + " not found");
        }
        return studentRepository.findEnrolledInCourse(courseId).stream()
                .map(mapper::toEnrolledStudentDto)
                .toList();
    }

    private Domain findDomain(Integer domainId) {
        return domainRepository.findById(domainId)
                .orElseThrow(() -> new ResourceNotFoundException("Domain " + domainId + " not found"));
    }
}

package com.iiitb.erp.controller;

import com.iiitb.erp.dto.DomainDto;
import com.iiitb.erp.dto.EnrolledStudentDto;
import com.iiitb.erp.dto.TimetableDto;
import com.iiitb.erp.security.CurrentUserService;
import com.iiitb.erp.service.TimetableService;
import jakarta.validation.constraints.Positive;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class TimetableController {
    private final TimetableService timetableService;
    private final CurrentUserService currentUserService;

    @GetMapping("/domains")
    public List<DomainDto> domains() {
        if (currentUserService.isAdmin()) {
            return timetableService.getAllDomains();
        }
        return List.of(timetableService.getDomain(currentUserService.currentStudentDomainId()));
    }

    @GetMapping("/domains/{domainId}/timetable")
    public TimetableDto timetable(@PathVariable @Positive Integer domainId) {
        currentUserService.assertCanViewDomain(domainId);
        return timetableService.getDomainTimetable(domainId);
    }

    @GetMapping("/courses/{courseId}/students")
    @PreAuthorize("hasRole('ADMIN')")
    public List<EnrolledStudentDto> enrolledStudents(@PathVariable @Positive Integer courseId) {
        return timetableService.getEnrolledStudents(courseId);
    }
}

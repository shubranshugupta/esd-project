package com.iiitb.erp.dto;

import java.util.List;

public record CourseTimetableDto(Integer courseId,
                                 String courseCode,
                                 String name,
                                 Integer credits,
                                 List<FacultyDto> faculty,
                                 List<SlotDto> slots) {
}

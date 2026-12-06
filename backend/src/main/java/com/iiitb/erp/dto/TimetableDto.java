package com.iiitb.erp.dto;

import java.util.List;

public record TimetableDto(Integer domainId, String domainName, List<CourseTimetableDto> courses) {
}

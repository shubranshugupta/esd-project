package com.iiitb.erp.repository;

import com.iiitb.erp.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Integer> {
    @Query("""
            select distinct c from Course c
            join c.domains d
            left join fetch c.schedules
            left join fetch c.faculty
            where d.id = :domainId
            """)
    List<Course> findTimetableByDomain(@Param("domainId") Integer domainId);
}

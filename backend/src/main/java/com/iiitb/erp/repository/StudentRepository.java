package com.iiitb.erp.repository;

import com.iiitb.erp.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Integer> {
    @Query("select s from Student s left join fetch s.domain where lower(s.email) = lower(:email)")
    Optional<Student> findByEmailWithDomain(@Param("email") String email);

    boolean existsByEmailIgnoreCase(String email);

    @Query("""
            select s from Student s
            left join fetch s.domain
            where s.id in (select sc.student.id from StudentCourse sc where sc.course.id = :courseId)
            order by s.rollNumber
            """)
    List<Student> findEnrolledInCourse(@Param("courseId") Integer courseId);
}

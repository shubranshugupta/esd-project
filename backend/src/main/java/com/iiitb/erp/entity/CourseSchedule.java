package com.iiitb.erp.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalTime;

@Entity
@Table(name = "course_schedule")
@Getter
@Setter
@NoArgsConstructor
public class CourseSchedule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @Column(name = "time", nullable = false)
    private LocalTime time;

    @Column(name = "day", nullable = false, length = 10)
    private String day;

    @Column(nullable = false, length = 20)
    private String room;

    @Column(nullable = false, length = 50)
    private String building;
}

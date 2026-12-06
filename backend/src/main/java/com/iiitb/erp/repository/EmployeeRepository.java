package com.iiitb.erp.repository;

import com.iiitb.erp.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee, Integer> {
    boolean existsByEmailIgnoreCaseAndDepartment_NameIgnoreCase(String email, String departmentName);
}

package com.example.employee_management_system.repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.employee_management_system.entity.Employee;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    // Search employees by name prefix
    List<Employee> findByEmpNameStartingWithIgnoreCase(String letter);

    // Search employees by experience
    List<Employee> findByDojBefore(LocalDate cutoffDate);

    // Search employees by minimum salary
    List<Employee> findByBsalaryGreaterThanEqual(BigDecimal salary);
}

package com.example.employee_management_system.service;

import java.math.BigDecimal;
import java.util.List;

import com.example.employee_management_system.entity.Employee;

public interface EmployeeService {

    Employee addEmployee(Employee employee);

    List<Employee> getAllEmployees();

    Employee getEmployeeById(Long empNo);

    Employee updateEmployee(Long empNo, Employee employee);

    void deleteEmployee(Long empNo);

    List<Employee> searchByPrefix(String letter);

    List<Employee> searchByExperience(int years);

    List<Employee> searchBySalary(BigDecimal minSalary);
}
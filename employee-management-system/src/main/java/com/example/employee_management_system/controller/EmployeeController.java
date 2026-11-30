
package com.example.employee_management_system.controller;

import java.math.BigDecimal;
import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.employee_management_system.entity.Employee;
import com.example.employee_management_system.service.EmployeeService;

@RestController
@RequestMapping("/api/v1/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {

    private final EmployeeService service;

    public EmployeeController(EmployeeService service) {
        this.service = service;
    }

    // Add Employee
    @PostMapping
    public ResponseEntity<Employee> addEmployee(
            @Valid @RequestBody Employee employee) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(service.addEmployee(employee));
    }

    // Get All Employees
    @GetMapping
    public List<Employee> getAllEmployees() {
        return service.getAllEmployees();
    }

    // Get Employee By ID
    @GetMapping("/{empNo}")
    public Employee getEmployeeById(@PathVariable Long empNo) {
        return service.getEmployeeById(empNo);
    }

    // Update Employee
    @PutMapping("/{empNo}")
    public Employee updateEmployee(
            @PathVariable Long empNo,
            @Valid @RequestBody Employee employee) {

        return service.updateEmployee(empNo, employee);
    }

    // Delete Employee
    @DeleteMapping("/{empNo}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable Long empNo) {

        service.deleteEmployee(empNo);

        return ResponseEntity.noContent().build();
    }

    // Search Employees By Name Prefix
    @GetMapping("/reports/prefix")
    public List<Employee> searchByPrefix(@RequestParam String letter) {
        return service.searchByPrefix(letter);
    }

    // Search Employees By Experience
    @GetMapping("/reports/experience")
    public List<Employee> searchByExperience(@RequestParam int years) {
        return service.searchByExperience(years);
    }

    // Search Employees By Minimum Salary
    @GetMapping("/reports/salary")
    public List<Employee> searchBySalary(
            @RequestParam BigDecimal minSalary) {

        return service.searchBySalary(minSalary);
    }
}

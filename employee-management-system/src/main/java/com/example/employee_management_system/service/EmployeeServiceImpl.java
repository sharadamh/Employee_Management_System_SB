
package com.example.employee_management_system.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.employee_management_system.ResourceNotFoundException;
import com.example.employee_management_system.entity.Employee;
import com.example.employee_management_system.repository.EmployeeRepository;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeServiceImpl(EmployeeRepository repository) {
        this.repository = repository;
    }

    // Add employee
    @Override
    public Employee addEmployee(Employee employee) {
        return repository.save(employee);
    }

    // Get all employees
    @Override
    public List<Employee> getAllEmployees() {
        return repository.findAll();
    }

    // Get employee by ID
    @Override
    public Employee getEmployeeById(Long empNo) {
        return repository.findById(empNo)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Employee not found with ID: " + empNo
                    )
                );
    }

    // Update employee
    @Override
    public Employee updateEmployee(Long empNo, Employee employee) {

        Employee existing = getEmployeeById(empNo);

        existing.setEmpName(employee.getEmpName());
        existing.setDoj(employee.getDoj());
        existing.setGender(employee.getGender());
        existing.setBsalary(employee.getBsalary());

        return repository.save(existing);
    }

    // Delete employee
    @Override
    public void deleteEmployee(Long empNo) {
        Employee employee = getEmployeeById(empNo);
        repository.delete(employee);
    }

    // Search by name prefix
    @Override
    public List<Employee> searchByPrefix(String letter) {
        return repository.findByEmpNameStartingWithIgnoreCase(letter);
    }

    // Search by experience
    @Override
    public List<Employee> searchByExperience(int years) {

        LocalDate cutoffDate = LocalDate.now().minusYears(years);

        return repository.findByDojBefore(cutoffDate);
    }

    // Search by minimum salary
    @Override
    public List<Employee> searchBySalary(BigDecimal minSalary) {
        return repository.findByBsalaryGreaterThanEqual(minSalary);
    }
}

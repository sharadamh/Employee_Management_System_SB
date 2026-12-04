### Employee Management System

### Project Overview

The Employee Management System is a web-based application developed to manage employee information. It allows users to add employee details, view employee records, and search employees based on name prefix, experience, and minimum salary.

### Features

- Add new employee details.
- View all employee records.
- Display Employee ID, Name, Date of Joining, Gender, and Basic Salary.
- Search employees by name prefix.
- Search employees by years of experience.
- Search employees by minimum salary.
- View all employee records.
- Clear employee input form.

### Technologies Used

- Java 21
- Spring Boot 3.3.5
- Spring Web
- Spring Data JPA
- MySQL / TiDB Cloud
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Maven
- Docker
- Render
- Git and GitHub

### Employee Details

The system manages the following information:
- Employee ID
- Employee Name
- Date of Joining
- Gender
- Basic Salary

### Validation Rules
- Employee name must not be empty.
- Employee name should contain valid characters.
- Date of joining must be a valid date.
- Gender must be selected.
- Basic salary must be a valid numeric value.
- Basic salary must not be negative.
- Employee ID should be unique.
- Experience search should accept valid numeric values.
- Minimum salary search should accept valid numeric values.
- Required fields must be filled before submitting the employee form.

### Database & Environment Setup

1. Configure the database used in the project.
2. Set up the required database connection.
3. Create a `.env` file for environment variables.
4. Configure the necessary database credentials and application settings.
5. Ensure that the database connection is working properly.

### Environment Variables

| **Variable** | **Description** | **Example** |
|---|---|---|
| `PORT` | Port number on which the server runs | `3000` |
| `DB_URL` | Database connection URL | `your_database_url` |
| `DB_USERNAME` | Database username | `your_database_username` |
| `DB_PASSWORD` | Database password | `your_database_password` |
| `NODE_ENV` | Application environment | `production` |


### How to Run

1. Clone the repository
```bash
git clone https://github.com/sharadamh/Employee_Management_System_SB.git
```

2. Open the project in Eclipse IDE or another Java IDE.

3. Configure the database connection and environment variables.

4. Build the project.
```bash
    mvn clean install
```

5.Run the Spring Boot application.
```bash
    mvn spring-boot:run
```

6.Open your browser and visit:
    http://localhost:8080

### API Endpoints
| **Method** | **Endpoint** | **Description** |
| ---------- | ------------------------------------------- | ------------------------- |
| GET        | `/api/v1/employees`                         | Get all employees         |
| GET        | `/api/v1/employees/{id}`                    | Get employee by ID        |
| POST       | `/api/v1/employees`                         | Add a new employee        |
| PUT        | `/api/v1/employees/{id}`                    | Update employee details  |
| DELETE     | `/api/v1/employees/{id}`                    | Delete an employee       |
| GET        | `/api/v1/employees/search?name={name}`       | Search employees by name |
| GET        | `/api/v1/employees/filter/experience`        | Filter by experience     |
| GET        | `/api/v1/employees/filter/salary?minSalary={amount}` | Filter by minimum salary |


### Live Demo Link

https://employeemanagementsystemsb-employee.vercel.app/

### Screenshots
### Home Page
![Employee Dashboard](1.png)

### Employee Reports 
![Employee Reports](2.png)

### Employee Records
![Employee Records](3.png)

## Author Details

**Name:** Sharada M H

**USN:** 4AL24CS181

**Branch:** Computer Science and Engineering

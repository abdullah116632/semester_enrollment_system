-- Faculties
CREATE TABLE faculties (
    id                      SERIAL PRIMARY KEY,
    FacultyName             VARCHAR(255) NOT NULL,
    FacultyCode             VARCHAR(50),
    NumberOfDepartments     INTEGER,
    NumberOfClassrooms      INTEGER,
    DeanName                VARCHAR(255),
    NumberOfTeachers        INTEGER,
    FacultyClubFee          DECIMAL(10,2),
    FacultyFee              DECIMAL(10,2),
    OtherFee                DECIMAL(10,2)
);

-- Semesters
CREATE TABLE semesters (
    id                      SERIAL PRIMARY KEY,
    SemesterId              VARCHAR(50),
    SemesterNumber          INTEGER,
    FacultyId               INTEGER NOT NULL,
    NumberOfCourses         INTEGER,
    TotalCredit             INTEGER,
    TuitionFee              DECIMAL(10,2),
    RegistrationFee         DECIMAL(10,2),
    AdmissionFee            DECIMAL(10,2),
    HealthCareFee           DECIMAL(10,2),
    CourseFee               DECIMAL(10,2),
    IdCardFee               DECIMAL(10,2),
    LibraryFee              DECIMAL(10,2),
    CommonRoomFee           DECIMAL(10,2),
    LaboratoryCautionFee    DECIMAL(10,2),
    LibraryCautionFee       DECIMAL(10,2),
    LibraryCardFee          DECIMAL(10,2),
    GamesSportsFee          DECIMAL(10,2),
    EnrollmentFee           DECIMAL(10,2),
    FOREIGN KEY (FacultyId) REFERENCES faculties(id) ON DELETE CASCADE
);

-- Courses
CREATE TABLE courses (
    id                      SERIAL PRIMARY KEY,
    CourseId                VARCHAR(50),
    CourseCode              VARCHAR(50) NOT NULL,
    CourseTitle             VARCHAR(255) NOT NULL,
    CreditHour              DECIMAL(3,1),
    SemesterId              INTEGER NOT NULL,
    FOREIGN KEY (SemesterId) REFERENCES semesters(id) ON DELETE CASCADE
);

-- Halls
CREATE TABLE halls (
    id                              SERIAL PRIMARY KEY,
    HallId                          VARCHAR(50),
    HallFullName                   VARCHAR(255),
    HallCode                        VARCHAR(50),
    AdmissionOrReadmissionFee       DECIMAL(10,2),
    HallUnionFee                    DECIMAL(10,2),
    HallFee                         DECIMAL(10,2),
    ElectricFee                     DECIMAL(10,2),
    SessionFee                      DECIMAL(10,2),
    SeatRent                        DECIMAL(10,2),
    IndoorGameFee                   DECIMAL(10,2),
    GeneratorFee                    DECIMAL(10,2)
);

-- Students
CREATE TABLE students (
    id                      SERIAL PRIMARY KEY,
    StudentId               VARCHAR(50) UNIQUE,
    UniversityId            VARCHAR(50),
    RegistrationNumber      VARCHAR(100) UNIQUE,
    FullName                VARCHAR(255) NOT NULL,
    PhoneNumber             VARCHAR(20),
    Email                   VARCHAR(255),
    Semester                VARCHAR(50),
    Session                 VARCHAR(20),
    Faculty                 VARCHAR(255),
    Hall                    VARCHAR(255),
    ImageUrl                VARCHAR(500),
    IsActive                BOOLEAN DEFAULT true,
    PasswordHash            VARCHAR(255),
    created_at              TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at              TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Student Results (junction + grades)
CREATE TABLE student_results (
    id                      SERIAL PRIMARY KEY,
    StudentResultId         VARCHAR(50),
    StudentId               INTEGER NOT NULL,
    CourseId                INTEGER NOT NULL,
    GPA                     DECIMAL(3,2),
    IsPassed                BOOLEAN DEFAULT false,
    FOREIGN KEY (StudentId) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (CourseId) REFERENCES courses(id) ON DELETE CASCADE,
    UNIQUE(StudentId, CourseId)  -- One result per student per course
);

-- Admins
CREATE TABLE admins (
    id                      SERIAL PRIMARY KEY,
    AdminId                 VARCHAR(50) UNIQUE,
    Username                VARCHAR(100) NOT NULL UNIQUE,
    Email                   VARCHAR(255) NOT NULL UNIQUE,
    PasswordHash            VARCHAR(255) NOT NULL,
    Role                    VARCHAR(50) DEFAULT 'admin',
    ImageUrl                VARCHAR(500)
);

-- Admit Cards
CREATE TABLE admit_cards (
    id                      SERIAL PRIMARY KEY,
    AdmitCardId             VARCHAR(50) UNIQUE,
    StudentId               INTEGER NOT NULL,
    UniversityId            VARCHAR(50),
    RegistrationNumber      VARCHAR(100),
    FullName                VARCHAR(255),
    Semester                VARCHAR(50),
    Session                 VARCHAR(20),
    CreatedAt               TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (StudentId) REFERENCES students(id) ON DELETE CASCADE
);

-- Enrollment Requests
CREATE TABLE enrollment_requests (
    id                      SERIAL PRIMARY KEY,
    StudentId               INTEGER NOT NULL,
    TransactionId           VARCHAR(100),
    RequestTime             TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    IsPaid                  BOOLEAN DEFAULT false,
    IsChecked               BOOLEAN DEFAULT false,
    PaymentVerifiedAt       TIMESTAMP,
    TotalAmount             DECIMAL(12,2),
    IsAdminChecked          BOOLEAN DEFAULT false,
    IsFacultyVerified       BOOLEAN DEFAULT false,
    IsHallVerified          BOOLEAN DEFAULT false,
    FOREIGN KEY (StudentId) REFERENCES students(id) ON DELETE CASCADE
);
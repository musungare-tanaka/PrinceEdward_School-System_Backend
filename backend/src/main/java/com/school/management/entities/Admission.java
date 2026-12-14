package com.school.management.entities;
import com.school.management.enums.AdmissionStatus;import jakarta.persistence.*;import java.time.*;import lombok.*;
@Entity @Table(name="admissions",indexes=@Index(name="idx_admissions_status",columnList="status")) @Getter @Setter @NoArgsConstructor
public class Admission {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private String firstName; private String middleName;@Column(nullable=false)private String lastName;
 @Column(nullable=false)private LocalDate dateOfBirth;private String gender;@Column(unique=true)private String nationalId;private String birthCertificateNumber;
 private String residentialAddress;private String nationality;private String previousSchool;
 @Column(nullable=false)private LocalDate admissionDate;
 @Column(nullable=false)private String academicYear;
 @Column(nullable=false)private String requestedClass;
 private String guardianName;private String guardianPhone;private String emergencyContact;private String medicalInformation;
 @Column(length=2000)private String notes;
 @Enumerated(EnumType.STRING)@Column(nullable=false)private AdmissionStatus status=AdmissionStatus.PENDING;
 @Column(nullable=false,updatable=false)private Instant createdAt=Instant.now();@Column(nullable=false)private Instant updatedAt=Instant.now();private String reviewedBy;
 @PreUpdate void update(){updatedAt=Instant.now();}
}

package com.school.management.entities;

import com.school.management.enums.*;
import jakarta.persistence.*;
import java.time.Instant;
import lombok.*;

@Entity @Table(name="users") @Getter @Setter @NoArgsConstructor
public class User {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private String firstName;
 @Column(nullable=false) private String lastName;
 @Column(nullable=false,unique=true) private String email;
 @Column(nullable=false,unique=true) private String username;
 @Column(nullable=false) private String passwordHash;
 private String phoneNumber;
 @Enumerated(EnumType.STRING) @Column(nullable=false) private Role role;
 @Enumerated(EnumType.STRING) @Column(nullable=false) private AccountStatus accountStatus=AccountStatus.ACTIVE;
 private Instant lastLoginAt;
 @Column(nullable=false,updatable=false) private Instant createdAt=Instant.now();
 @Column(nullable=false) private Instant updatedAt=Instant.now();
 private String createdBy; private String updatedBy;
 @PreUpdate void updateTimestamp(){updatedAt=Instant.now();}
}

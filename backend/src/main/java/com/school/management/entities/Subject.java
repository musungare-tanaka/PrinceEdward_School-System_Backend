package com.school.management.entities;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="subjects") @Getter @Setter @NoArgsConstructor
public class Subject { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id; @Column(nullable=false) private String name; @Column(nullable=false,unique=true) private String code; @Column(nullable=false) private boolean active=true; }

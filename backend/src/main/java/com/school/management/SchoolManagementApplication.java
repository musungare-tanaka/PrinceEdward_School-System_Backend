package com.school.management;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

@SpringBootApplication
@EnableMethodSecurity
public class SchoolManagementApplication {
    public static void main(String[] args) { SpringApplication.run(SchoolManagementApplication.class, args); }
}

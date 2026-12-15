package com.school.management.dtos.requests;
import com.school.management.enums.Role;import jakarta.validation.constraints.*;
public record CreateUserRequest(@NotBlank @Size(max=100) String firstName,@NotBlank @Size(max=100) String lastName,@NotBlank @Email @Size(max=254) String email,@NotBlank @Size(min=3,max=80) String username,@NotBlank @Size(min=10,max=100) String password,@NotNull Role role,@Size(max=40) String phoneNumber,Long subjectId){}

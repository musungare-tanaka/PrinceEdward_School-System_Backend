package com.school.management.dtos.requests;
import jakarta.validation.constraints.NotBlank;
public record LoginRequest(@NotBlank String username,@NotBlank String password) {}

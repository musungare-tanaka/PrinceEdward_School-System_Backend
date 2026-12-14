package com.school.management.dtos.responses;
public record AuthResponse(String accessToken,String refreshToken,String tokenType,long expiresIn,UserResponse user) {}

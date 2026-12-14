package com.school.management.dtos.responses;
import com.school.management.entities.User;
import com.school.management.enums.*;
public record UserResponse(Long id,String firstName,String lastName,String email,String username,String phoneNumber,Role role,AccountStatus accountStatus) {
 public static UserResponse from(User u){return new UserResponse(u.getId(),u.getFirstName(),u.getLastName(),u.getEmail(),u.getUsername(),u.getPhoneNumber(),u.getRole(),u.getAccountStatus());}
}

package com.school.management.controllers;
import com.school.management.dtos.responses.UserResponse;import com.school.management.enums.Role;import com.school.management.repositories.UserRepository;import java.util.List;import org.springframework.security.access.prepost.PreAuthorize;import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/v1/staff") @PreAuthorize("hasAnyRole('ADMIN','HEADMASTER')") public class StaffController {
 private final UserRepository users;public StaffController(UserRepository users){this.users=users;}
 @GetMapping public List<UserResponse> list(){return users.findAll().stream().filter(u->u.getRole()!=Role.STUDENT).map(UserResponse::from).toList();}
}

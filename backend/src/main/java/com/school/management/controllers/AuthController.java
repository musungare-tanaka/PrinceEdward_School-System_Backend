package com.school.management.controllers;
import com.school.management.dtos.requests.LoginRequest; import com.school.management.dtos.responses.*; import com.school.management.repositories.UserRepository; import com.school.management.services.AuthService; import jakarta.validation.Valid; import java.util.Map; import org.springframework.security.core.Authentication; import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/v1/auth") public class AuthController {
 private final AuthService auth;private final UserRepository users;public AuthController(AuthService auth,UserRepository users){this.auth=auth;this.users=users;}
 @PostMapping("/login") public AuthResponse login(@Valid @RequestBody LoginRequest body){return auth.login(body);}
 @PostMapping("/refresh") public AuthResponse refresh(@RequestBody Map<String,String> body){return auth.rotate(body.get("refreshToken"));}
 @PostMapping("/logout") public Map<String,String> logout(@RequestBody(required=false) Map<String,String> body){auth.logout(body==null?null:body.get("refreshToken"));return Map.of("message","Logged out");}
 @GetMapping("/me") public UserResponse me(Authentication a){return users.findByUsernameIgnoreCase(a.getName()).map(UserResponse::from).orElseThrow();}
}

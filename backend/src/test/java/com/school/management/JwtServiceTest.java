package com.school.management;
import static org.junit.jupiter.api.Assertions.*;import com.school.management.entities.User;import com.school.management.enums.Role;import com.school.management.security.JwtService;import org.junit.jupiter.api.Test;
class JwtServiceTest {
 @Test void createsSignedTokenForUser(){JwtService service=new JwtService("this-is-a-test-secret-key-with-at-least-32-bytes",60000);User u=new User();u.setUsername("teacher");u.setRole(Role.TEACHER);String token=service.create(u);assertEquals("teacher",service.subject(token));assertEquals(60000,service.expiration());}
}

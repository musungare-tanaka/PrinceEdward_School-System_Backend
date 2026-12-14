package com.school.management.security;
import com.school.management.repositories.UserRepository;
import com.school.management.enums.AccountStatus;
import jakarta.servlet.*; import jakarta.servlet.http.*; import java.io.IOException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component; import org.springframework.web.filter.OncePerRequestFilter;
@Component
public class JwtFilter extends OncePerRequestFilter {
 private final JwtService jwt; private final UserRepository users;
 public JwtFilter(JwtService jwt,UserRepository users){this.jwt=jwt;this.users=users;}
 @Override protected void doFilterInternal(HttpServletRequest req,HttpServletResponse res,FilterChain chain)throws ServletException,IOException{
  String h=req.getHeader("Authorization"); if(h!=null&&h.startsWith("Bearer "))try{String name=jwt.subject(h.substring(7));var u=users.findByUsernameIgnoreCase(name).orElse(null);if(u!=null&&u.getAccountStatus()==AccountStatus.ACTIVE){var a=new UsernamePasswordAuthenticationToken(u.getUsername(),null,java.util.List.of(new SimpleGrantedAuthority("ROLE_"+u.getRole())));SecurityContextHolder.getContext().setAuthentication(a);}}catch(Exception ignored){}
  chain.doFilter(req,res);
 }
}

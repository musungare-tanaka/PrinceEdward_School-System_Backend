package com.school.management.repositories;
import com.school.management.entities.Subject;import org.springframework.data.jpa.repository.JpaRepository;
public interface SubjectRepository extends JpaRepository<Subject,Long>{boolean existsByCodeIgnoreCase(String code);}

package com.school.management.repositories;
import com.school.management.entities.Admission;import com.school.management.enums.AdmissionStatus;import org.springframework.data.jpa.repository.JpaRepository;import java.util.List;
public interface AdmissionRepository extends JpaRepository<Admission,Long>{List<Admission> findAllByStatus(AdmissionStatus status);boolean existsByNationalIdIgnoreCase(String id);}

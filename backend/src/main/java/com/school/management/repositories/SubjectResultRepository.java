package com.school.management.repositories;
import com.school.management.entities.SubjectResult;import java.util.*;import org.springframework.data.jpa.repository.JpaRepository;
public interface SubjectResultRepository extends JpaRepository<SubjectResult,Long>{List<SubjectResult> findAllByStudentIdAndAcademicYearAndTerm(Long studentId,String year,String term);List<SubjectResult> findAllByAcademicYearAndTerm(String year,String term);Optional<SubjectResult> findByStudentIdAndSubjectIdAndAcademicYearAndTerm(Long student,Long subject,String year,String term);}

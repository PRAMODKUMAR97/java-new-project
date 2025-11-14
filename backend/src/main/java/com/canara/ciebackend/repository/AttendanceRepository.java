package com.canara.ciebackend.repository;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.canara.ciebackend.model.Attendance;
import java.time.LocalDate;
import java.util.List;

public interface AttendanceRepository extends MongoRepository<Attendance, String> {
    List<Attendance> findByCourseIdAndDate(String courseId, LocalDate date);
    List<Attendance> findByStudentId(String studentId);
}

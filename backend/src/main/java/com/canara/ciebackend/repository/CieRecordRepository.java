package com.canara.ciebackend.repository;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.canara.ciebackend.model.CieRecord;
import java.util.List;

public interface CieRecordRepository extends MongoRepository<CieRecord, String> {
    List<CieRecord> findByStudentId(String studentId);
    List<CieRecord> findByCourseId(String courseId);
}

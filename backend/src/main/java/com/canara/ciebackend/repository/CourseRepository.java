package com.canara.ciebackend.repository;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.canara.ciebackend.model.Course;
import java.util.List;
public interface CourseRepository extends MongoRepository<Course, String> {
    List<Course> findByTeacherId(String teacherId);
}

package com.canara.ciebackend.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Autowired;
import com.canara.ciebackend.repository.*;
import com.canara.ciebackend.model.*;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDate;
import java.util.List;

@Component
public class SampleDataLoader implements CommandLineRunner {

    @Autowired UserRepository userRepository;
    @Autowired CourseRepository courseRepository;
    @Autowired AttendanceRepository attendanceRepository;
    @Autowired CieRecordRepository cieRecordRepository;
    @Autowired PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if(userRepository.count() > 0) return;

        User admin = new User("Admin User","admin@example.com", passwordEncoder.encode("admin123"), "ADMIN");
        User teacher = new User("Prof. Rao","rao@example.com", passwordEncoder.encode("teacher123"), "TEACHER");
        User student = new User("Student One","student@example.com", passwordEncoder.encode("student123"), "STUDENT");

        userRepository.saveAll(List.of(admin, teacher, student));

        Course c1 = new Course("CS101","Data Structures", teacher.getId());
        Course c2 = new Course("CS102","Algorithms", teacher.getId());
        courseRepository.saveAll(List.of(c1,c2));

        attendanceRepository.save(new Attendance(student.getId(), c1.getId(), LocalDate.now().minusDays(1), true));
        attendanceRepository.save(new Attendance(student.getId(), c1.getId(), LocalDate.now(), false));

        cieRecordRepository.save(new CieRecord(student.getId(), c1.getId(), 38, "Good"));
    }
}

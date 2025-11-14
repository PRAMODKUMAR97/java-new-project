package com.canara.ciebackend.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import com.canara.ciebackend.repository.AttendanceRepository;
import com.canara.ciebackend.model.Attendance;
import java.util.List;
import java.time.LocalDate;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import com.canara.ciebackend.security.UserDetailsImpl;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {
    @Autowired
    AttendanceRepository attendanceRepository;

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasRole('ADMIN') or #studentId == principal.id or hasRole('TEACHER')")
    public List<Attendance> byStudent(@PathVariable String studentId){
        return attendanceRepository.findByStudentId(studentId);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public Attendance mark(@RequestBody Attendance a){
        // if date null, set today
        if(a.getDate() == null) a.setDate(LocalDate.now());
        return attendanceRepository.save(a);
    }

    @GetMapping("/course/{courseId}/date/{date}")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public List<Attendance> byCourseDate(@PathVariable String courseId, @PathVariable String date){
        LocalDate d = LocalDate.parse(date);
        return attendanceRepository.findByCourseIdAndDate(courseId, d);
    }
}

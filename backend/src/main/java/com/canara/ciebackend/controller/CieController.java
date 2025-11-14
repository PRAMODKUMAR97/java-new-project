package com.canara.ciebackend.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import com.canara.ciebackend.repository.CieRecordRepository;
import com.canara.ciebackend.model.CieRecord;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;

@RestController
@RequestMapping("/api/cie")
public class CieController {
    @Autowired
    CieRecordRepository cieRecordRepository;

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasRole('ADMIN') or #studentId == principal.id or hasRole('TEACHER')")
    public List<CieRecord> byStudent(@PathVariable String studentId){
        return cieRecordRepository.findByStudentId(studentId);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public CieRecord create(@RequestBody CieRecord r){
        return cieRecordRepository.save(r);
    }

    @GetMapping("/course/{courseId}")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public List<CieRecord> byCourse(@PathVariable String courseId){
        return cieRecordRepository.findByCourseId(courseId);
    }
}

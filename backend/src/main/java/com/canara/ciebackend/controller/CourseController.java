package com.canara.ciebackend.controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import com.canara.ciebackend.repository.CourseRepository;
import com.canara.ciebackend.model.Course;
import java.util.List;
import java.util.Optional;
import org.springframework.security.access.prepost.PreAuthorize;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    @Autowired
    CourseRepository courseRepository;

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public List<Course> all(){ return courseRepository.findAll(); }

    @PostMapping
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public Course create(@RequestBody Course c){ return courseRepository.save(c); }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public Optional<Course> get(@PathVariable String id){ return courseRepository.findById(id); }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public Course update(@PathVariable String id, @RequestBody Course c){ c.setId(id); return courseRepository.save(c); }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public void delete(@PathVariable String id){ courseRepository.deleteById(id); }
}

package com.canara.ciebackend.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import com.canara.ciebackend.repository.UserRepository;
import com.canara.ciebackend.model.User;
import java.util.List;
import java.util.Optional;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import com.canara.ciebackend.security.UserDetailsImpl;

@RestController
@RequestMapping("/api/users")
public class UserController {
    @Autowired
    UserRepository userRepository;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<User> allUsers(){ return userRepository.findAll(); }

    @GetMapping("/me")
    @PreAuthorize("isAuthenticated()")
    public Optional<User> me(@AuthenticationPrincipal UserDetailsImpl userDetails){
        return userRepository.findById(userDetails.getId());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Optional<User> getUser(@PathVariable String id){ return userRepository.findById(id); }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or #id == principal.id")
    public User updateUser(@PathVariable String id, @RequestBody User u){
        u.setId(id);
        return userRepository.save(u);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteUser(@PathVariable String id){
        userRepository.deleteById(id);
    }
}

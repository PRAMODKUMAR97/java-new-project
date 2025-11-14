package com.canara.ciebackend.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.canara.ciebackend.repository.UserRepository;
import com.canara.ciebackend.model.User;
import com.canara.ciebackend.payload.*;

import com.canara.ciebackend.security.JwtUtils;
import com.canara.ciebackend.service.AuthService;

import java.util.Optional;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder passwordEncoder;

    @Autowired
    JwtUtils jwtUtils;

    @Autowired
    AuthService authService;

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody SignupRequest signUpRequest){
        if(userRepository.existsByEmail(signUpRequest.getEmail())){
            return ResponseEntity
                    .badRequest()
                    .body("Error: Email is already in use!");
        }
        // create user
        User user = new User(signUpRequest.getName(),
                             signUpRequest.getEmail(),
                             passwordEncoder.encode(signUpRequest.getPassword()),
                             signUpRequest.getRole() == null ? "STUDENT" : signUpRequest.getRole());
        userRepository.save(user);
        // create verification token and return it (in production, email it)
        String token = authService.createVerificationToken(user.getId());
        Map<String,String> resp = new HashMap<>();
        resp.put("message","User registered successfully. Verify using token (in production this is emailed).");
        resp.put("verificationToken", token);
        return ResponseEntity.status(HttpStatus.CREATED).body(resp);
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verify(@RequestParam("token") String token){
        boolean ok = authService.verifyToken(token);
        if(!ok) return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid or expired token");
        return ResponseEntity.ok("Account verified successfully");
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestParam("email") String email){
        Optional<User> uopt = userRepository.findByEmail(email);
        if(uopt.isEmpty()) return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email not found");
        String token = authService.createPasswordResetToken(uopt.get().getId());
        Map<String,String> resp = new HashMap<>();
        resp.put("message","Password reset token created (in production this is emailed).");
        resp.put("resetToken", token);
        return ResponseEntity.ok(resp);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestParam("token") String token, @RequestParam("newPassword") String newPassword){
        boolean ok = authService.resetPassword(token, newPassword);
        if(!ok) return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid or expired token or user not found");
        return ResponseEntity.ok("Password updated successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest){
        Optional<User> userOpt = userRepository.findByEmail(loginRequest.getEmail());
        if(userOpt.isEmpty()){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
        User user = userOpt.get();
        if(!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
        String token = jwtUtils.generateJwtToken(user.getId());
        JwtResponse resp = new JwtResponse(token, user.getId(), user.getEmail(), user.getName());
        return ResponseEntity.ok(resp);
    }
}

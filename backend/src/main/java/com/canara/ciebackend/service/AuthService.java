package com.canara.ciebackend.service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import com.canara.ciebackend.repository.*;
import com.canara.ciebackend.model.*;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.UUID;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Value;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class AuthService {
    @Autowired UserRepository userRepository;
    @Autowired VerificationTokenRepository verificationTokenRepository;
    @Autowired PasswordResetTokenRepository passwordResetTokenRepository;
    @Autowired PasswordEncoder passwordEncoder;

    private static final Logger logger = LoggerFactory.getLogger(AuthService.class);

    public String createVerificationToken(String userId){
        String token = UUID.randomUUID().toString();
        VerificationToken vt = new VerificationToken(userId, token, Instant.now().plus(1, ChronoUnit.DAYS));
        verificationTokenRepository.save(vt);
        // In production send email. For now return token for testing.
        logger.info("Verification token created for user {}: {}", userId, token);
        return token;
    }

    public boolean verifyToken(String token){
        Optional<VerificationToken> opt = verificationTokenRepository.findByToken(token);
        if(opt.isEmpty()) return false;
        VerificationToken vt = opt.get();
        if(vt.getExpiresAt().isBefore(Instant.now())) return false;
        // mark user's verified flag? For simplicity, assume verified if token valid.
        // You could add a 'verified' field on User model if desired.
        verificationTokenRepository.delete(vt);
        return true;
    }

    public String createPasswordResetToken(String userId){
        String token = UUID.randomUUID().toString();
        PasswordResetToken pt = new PasswordResetToken(userId, token, Instant.now().plus(1, ChronoUnit.HOURS));
        passwordResetTokenRepository.save(pt);
        logger.info("Password reset token for {} : {}", userId, token);
        return token;
    }

    public boolean resetPassword(String token, String newPassword){
        Optional<PasswordResetToken> opt = passwordResetTokenRepository.findByToken(token);
        if(opt.isEmpty()) return false;
        PasswordResetToken pt = opt.get();
        if(pt.getExpiresAt().isBefore(Instant.now())) return false;
        Optional<com.canara.ciebackend.model.User> uopt = userRepository.findById(pt.getUserId());
        if(uopt.isEmpty()) return false;
        com.canara.ciebackend.model.User u = uopt.get();
        u.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(u);
        passwordResetTokenRepository.delete(pt);
        return true;
    }
}

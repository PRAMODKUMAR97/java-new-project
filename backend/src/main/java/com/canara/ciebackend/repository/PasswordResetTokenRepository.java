package com.canara.ciebackend.repository;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.canara.ciebackend.model.PasswordResetToken;
import java.util.Optional;

public interface PasswordResetTokenRepository extends MongoRepository<PasswordResetToken, String> {
    Optional<PasswordResetToken> findByToken(String token);
}

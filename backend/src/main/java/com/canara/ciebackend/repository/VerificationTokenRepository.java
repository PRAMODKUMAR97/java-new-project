package com.canara.ciebackend.repository;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.canara.ciebackend.model.VerificationToken;
import java.util.Optional;

public interface VerificationTokenRepository extends MongoRepository<VerificationToken, String> {
    Optional<VerificationToken> findByToken(String token);
}

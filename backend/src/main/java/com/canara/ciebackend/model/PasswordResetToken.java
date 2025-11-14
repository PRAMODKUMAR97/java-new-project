package com.canara.ciebackend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.Instant;

@Document(collection = "password_reset_tokens")
public class PasswordResetToken {
    @Id
    private String id;
    private String userId;
    private String token;
    private Instant expiresAt;

    public PasswordResetToken() {}
    public PasswordResetToken(String userId, String token, Instant expiresAt){
        this.userId=userId; this.token=token; this.expiresAt=expiresAt;
    }
    public String getId(){return id;} public void setId(String id){this.id=id;}
    public String getUserId(){return userId;} public void setUserId(String u){this.userId=u;}
    public String getToken(){return token;} public void setToken(String t){this.token=t;}
    public Instant getExpiresAt(){return expiresAt;} public void setExpiresAt(Instant e){this.expiresAt=e;}
}

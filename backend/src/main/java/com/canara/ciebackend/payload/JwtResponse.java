package com.canara.ciebackend.payload;
public class JwtResponse {
    private String token;
    private String type = "Bearer";
    private String id;
    private String email;
    private String name;
    public JwtResponse(String token, String id, String email, String name){
        this.token=token; this.id=id; this.email=email; this.name=name;
    }
    public String getToken(){return token;} public String getType(){return type;}
    public String getId(){return id;} public String getEmail(){return email;} public String getName(){return name;}
}

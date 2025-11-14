package com.canara.ciebackend.payload;
public class SignupRequest {
    private String name;
    private String email;
    private String password;
    private String role;
    public String getName(){return name;} public void setName(String n){name=n;}
    public String getEmail(){return email;} public void setEmail(String e){email=e;}
    public String getPassword(){return password;} public void setPassword(String p){password=p;}
    public String getRole(){return role;} public void setRole(String r){role=r;}
}

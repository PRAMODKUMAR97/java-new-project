package com.canara.ciebackend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "courses")
public class Course {
    @Id
    private String id;
    private String code;
    private String title;
    private String teacherId;

    public Course() {}
    public Course(String code, String title, String teacherId){
        this.code=code; this.title=title; this.teacherId=teacherId;
    }
    public String getId(){return id;} public void setId(String id){this.id=id;}
    public String getCode(){return code;} public void setCode(String c){this.code=c;}
    public String getTitle(){return title;} public void setTitle(String t){this.title=t;}
    public String getTeacherId(){return teacherId;} public void setTeacherId(String t){this.teacherId=t;}
}

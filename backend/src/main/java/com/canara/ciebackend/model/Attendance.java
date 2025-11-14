package com.canara.ciebackend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;

@Document(collection = "attendance")
public class Attendance {
    @Id
    private String id;
    private String studentId;
    private String courseId;
    private LocalDate date;
    private boolean present;

    public Attendance() {}
    public Attendance(String studentId, String courseId, LocalDate date, boolean present){
        this.studentId=studentId; this.courseId=courseId; this.date=date; this.present=present;
    }
    public String getId(){return id;} public void setId(String id){this.id=id;}
    public String getStudentId(){return studentId;} public void setStudentId(String s){this.studentId=s;}
    public String getCourseId(){return courseId;} public void setCourseId(String c){this.courseId=c;}
    public LocalDate getDate(){return date;} public void setDate(LocalDate d){this.date=d;}
    public boolean isPresent(){return present;} public void setPresent(boolean p){this.present=p;}
}

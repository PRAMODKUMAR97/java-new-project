package com.canara.ciebackend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "cie_records")
public class CieRecord {
    @Id
    private String id;
    private String studentId;
    private String courseId;
    private int cieMarks; // out of 50 or as per your system
    private String remarks;

    public CieRecord(){}
    public CieRecord(String studentId, String courseId, int cieMarks, String remarks){
        this.studentId=studentId; this.courseId=courseId; this.cieMarks=cieMarks; this.remarks=remarks;
    }
    public String getId(){return id;} public void setId(String id){this.id=id;}
    public String getStudentId(){return studentId;} public void setStudentId(String s){this.studentId=s;}
    public String getCourseId(){return courseId;} public void setCourseId(String c){this.courseId=c;}
    public int getCieMarks(){return cieMarks;} public void setCieMarks(int m){this.cieMarks=m;}
    public String getRemarks(){return remarks;} public void setRemarks(String r){this.remarks=r;}
}

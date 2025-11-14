package com.canara.ciebackend.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.ResponseEntity;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;

import java.io.IOException;
import java.util.Map;
import java.util.HashMap;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;

@RestController
@RequestMapping("/api/uploads")
public class UploadController {

    // Provide CLOUDINARY_URL as environment variable or set below in application.properties
    @Value("${cloudinary.url:}")
    private String cloudinaryUrl;

    @PostMapping("/image")
    public ResponseEntity<?> uploadImage(@RequestParam("file") MultipartFile file) throws IOException {
        if(file == null || file.isEmpty()){
            return ResponseEntity.badRequest().body("No file uploaded");
        }
        if(cloudinaryUrl == null || cloudinaryUrl.isBlank()){
            // Fallback: return a mock object and instruct user to set CLOUDINARY_URL
            Map<String,String> resp = new HashMap<>();
            resp.put("message","Cloudinary not configured. Set env CLOUDINARY_URL or cloudinary.url in properties.");
            resp.put("filename", file.getOriginalFilename());
            return ResponseEntity.ok(resp);
        }
        Cloudinary cloudinary = new Cloudinary(cloudinaryUrl);
        Map uploadResult = cloudinary.uploader().upload(file.getBytes(), ObjectUtils.emptyMap());
        return ResponseEntity.ok(uploadResult);
    }
}

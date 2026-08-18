package com.ngos.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class ApplicationDTO {
    
    @NotBlank(message = "Full name is required")
    private String fullName;
    
    @NotBlank(message = "Date of birth is required")
    private String dateOfBirth;
    
    @NotBlank(message = "Mobile number is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Mobile number must be 10 digits")
    private String mobileNumber;
    
    @NotBlank(message = "Email address is required")
    @Email(message = "Invalid email address")
    private String emailAddress;
    
    @NotBlank(message = "PAN number is required")
    @Pattern(regexp = "^[A-Z]{5}[0-9]{4}[A-Z]{1}$", message = "Invalid PAN format")
    private String panNumber;
    
    @NotBlank(message = "Aadhaar number is required")
    @Pattern(regexp = "^[0-9]{12}$", message = "Aadhaar must be 12 digits (without spaces)")
    private String aadhaarNumber;
    
    @NotBlank(message = "Mother's full name is required")
    private String mothersFullName;
    
    private String maritalStatus;
    private String nationality;
    
    private boolean draft;
}

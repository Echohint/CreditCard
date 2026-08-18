package com.ngos.backend.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ApplicationResponseDTO {
    private String id; // The APP-1234
    private String name;
    private String status;
    private String age; // e.g. "2 days"
    private String handler; // Name of the handler or null
    private String date; // Formatted date
}

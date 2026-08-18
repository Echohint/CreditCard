package com.ngos.backend.entity;

public enum ApplicationStatus {
    DRAFT("Draft"),
    OPEN("Open"),
    IN_PROGRESS("In Progress"),
    APPROVED("Approved"),
    REJECTED("Rejected");

    private final String displayName;

    ApplicationStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}

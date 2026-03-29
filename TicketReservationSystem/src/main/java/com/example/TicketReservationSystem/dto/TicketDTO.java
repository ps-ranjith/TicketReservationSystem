package com.example.TicketReservationSystem.dto;


import jakarta.persistence.Column;
import jakarta.validation.constraints.*;

import java.time.LocalDateTime;

public class TicketDTO {

    @NotBlank(message = "Title is mandatory")
    private String title;

    @Size(min = 20, max = 60, message = "The Description must be length of between 20 to 60")
    @NotBlank(message = "Description is mandatory,")
    private String description;

    @Pattern(regexp = "LOW|MEDIUM|HIGH", message = "Priority must be Low, Medium or High")
    @NotBlank(message = "Priority is mandatory, Please Provide Low, Medium or High")
    private String priority;

    @Pattern(regexp = "OPEN|IN_PROGRESS|CLOSED", message = "Status must be Open, In Progress or Closed")
    @NotBlank(message = "Status is mandatory, Please Provide Open, In Progress or Closed")
    private String status;

    @NotNull
    private LocalDateTime createdDate;

    @Email
    @NotBlank(message = "Email ID is mandatory, Please Provide a valid email")
    private String emailId;


    public TicketDTO() {
    }

    public TicketDTO(String title, String description, String priority, String status, LocalDateTime createdDate, String emailId) {
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.status = status;
        this.createdDate = createdDate;
        this.emailId = emailId;
    }


    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getCreatedDate() {
        return createdDate;
    }

    public void setCreatedDate(LocalDateTime createdDate) {
        this.createdDate = createdDate;
    }

    public String getEmailId() {
        return emailId;
    }

    public void setEmailId(String emailId) {
        this.emailId = emailId;
    }


}

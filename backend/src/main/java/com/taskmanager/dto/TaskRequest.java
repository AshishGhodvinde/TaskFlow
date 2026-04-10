package com.taskmanager.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;


public class TaskRequest {



    public record CreateTaskRequest(
            @NotBlank(message = "Title must not be blank")
            @Size(max = 255, message = "Title must not exceed 255 characters")
            String title
    ) {}



    public record UpdateTaskRequest(
            Boolean completed,
            String title
    ) {}
}

package com.taskmanager.service;

import com.taskmanager.dto.TaskRequest.CreateTaskRequest;
import com.taskmanager.dto.TaskRequest.UpdateTaskRequest;
import com.taskmanager.entity.Task;
import com.taskmanager.exception.TaskNotFoundException;
import com.taskmanager.repository.TaskRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;


@Service
@Transactional
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }


    @Transactional(readOnly = true)
    public List<Task> getAllTasks() {
        return taskRepository.findAll()
                .stream()
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .toList();
    }


    public Task createTask(CreateTaskRequest request) {
        Task task = new Task(request.title().trim());
        return taskRepository.save(task);
    }


    public Task updateTask(Long id, UpdateTaskRequest updateRequest) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException(id));

        if (updateRequest.completed() != null) {
            task.setCompleted(updateRequest.completed());
        }

        if (updateRequest.title() != null) {
            String trimmed = updateRequest.title().trim();
            if (trimmed.isEmpty()) {
                throw new IllegalArgumentException("Title must not be blank");
            }
            task.setTitle(trimmed);
        }

        return taskRepository.save(task);
    }


    public void deleteTask(Long id) {
        if (!taskRepository.existsById(id)) {
            throw new TaskNotFoundException(id);
        }
        taskRepository.deleteById(id);
    }
}

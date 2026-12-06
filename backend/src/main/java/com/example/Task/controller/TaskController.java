package com.example.Task.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.Task.entity.Task;
import com.example.Task.service.TaskService;


@RestController
@RequestMapping("/tasks")
@CrossOrigin("*")
public class TaskController {


    @Autowired
    private TaskService taskService;


    @PostMapping
    public ResponseEntity<Task> createTask(
            @RequestBody Task task) {

        return ResponseEntity.ok(
                taskService.createTask(task)
        );
    }


    @GetMapping
    public ResponseEntity<List<Task>> getAllTasks() {

        return ResponseEntity.ok(
                taskService.getAllTasks()
        );
    }


    @GetMapping("/{id}")
    public ResponseEntity<Task> getTaskById(
            @PathVariable Long id) {

        Task task = taskService.getTaskById(id);

        if(task == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(task);
    }


    @PutMapping("/{id}")
    public ResponseEntity<Task> updateTask(
            @PathVariable Long id,
            @RequestBody Task task) {


        Task updatedTask = taskService.updateTask(id, task);

        if(updatedTask == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedTask);
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTask(
            @PathVariable Long id) {

        taskService.deleteTask(id);

        return ResponseEntity.ok("Task deleted successfully");
    }


    @GetMapping("/users/{userId}")
    public ResponseEntity<List<Task>> getTaskByUser(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                taskService.getTaskByUser(userId)
        );
    }

}
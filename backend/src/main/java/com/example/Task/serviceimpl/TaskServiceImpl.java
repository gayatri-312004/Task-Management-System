package com.example.Task.serviceimpl;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Task.entity.Task;
import com.example.Task.repository.TaskRepository;
import com.example.Task.service.TaskService;
@Service
public class TaskServiceImpl implements TaskService {

     @Autowired
     private TaskRepository taskRepository;

    @Override
    public Task createTask(Task task) {

        return taskRepository.save(task);
    }

     @Override
    public List<Task> getAllTasks() {

        return taskRepository.findAll();
    }

    @Override
    public Task getTaskById(Long id) {

        return taskRepository.findById(id)
                .orElse(null);
    }

    @Override
    public Task updateTask(Long id, Task task) {

      Task existingTask = taskRepository.findById(id)
                .orElse(null);

    if(existingTask != null) {
            existingTask.setTitle(task.getTitle());

            existingTask.setDescription(task.getDescription());

            existingTask.setPriority(task.getPriority());

            existingTask.setStatus(task.getStatus());

            existingTask.setCategory(task.getCategory());

            existingTask.setDueDate(task.getDueDate());


            return taskRepository.save(existingTask);
        }
        return null;
    }

     @Override
    public void deleteTask(Long id) {

        taskRepository.deleteById(id);
    }
     
     @Override
     public List<Task> getTaskByUser(Long userId) {

         return taskRepository.findAll()
                 .stream()
                 .filter(task -> 
                     task.getUser() != null &&
                     task.getUser().getId().equals(userId)
                 )
                 .toList();

     }
}
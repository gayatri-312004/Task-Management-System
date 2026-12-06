package com.example.Task.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.Task.entity.Task;


@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

}
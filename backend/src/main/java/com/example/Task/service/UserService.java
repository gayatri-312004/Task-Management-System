package com.example.Task.service;

import java.util.List;

import com.example.Task.entity.User;

public interface UserService {

    User createUser(User user);

    List<User> getAllUsers();

    User getUserById(Long id);

    User updateUser(Long id, User user);
    
    void deleteUser(Long id);

    User findByEmail(String email);

}
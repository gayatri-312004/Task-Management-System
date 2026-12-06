package com.example.Task.serviceimpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Task.entity.User;
import com.example.Task.repository.UserRepository;
import com.example.Task.service.UserService;


@Service
public class UserServiceImpl implements UserService {


    @Autowired
    private UserRepository userRepository;

     @Override
    public User createUser(User user) {

        return userRepository.save(user);
    }

    @Override
    public List<User> getAllUsers() {

        return userRepository.findAll();
    }

    @Override
    public User getUserById(Long id) {

        return userRepository.findById(id)
                .orElse(null);
    }

    @Override
    public User updateUser(Long id, User user) {


        User existingUser = userRepository.findById(id)
                .orElse(null);


        if(existingUser != null) {

            existingUser.setName(user.getName());

            existingUser.setEmail(user.getEmail());

            existingUser.setPassword(user.getPassword());


            return userRepository.save(existingUser);
        }


        return null;
    }

    @Override
    public void deleteUser(Long id) {

        userRepository.deleteById(id);
    }


    @Override
    public User findByEmail(String email) {

        return userRepository.findByEmail(email);
    }

}
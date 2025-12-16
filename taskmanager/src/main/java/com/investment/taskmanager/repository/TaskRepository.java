package com.investment.taskmanager.repository;

import com.investment.taskmanager.model.Task;
import com.investment.taskmanager.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, Long> {

    // Get all tasks of a specific user
    List<Task> findByUser(User user);

    // Get a specific task belonging to a specific user
    Optional<Task> findByIdAndUser(Long id, User user);
}

package com.investment.taskmanager.model;

import com.investment.taskmanager.enums.TaskStatus;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Data                     // Includes @Getter, @Setter, @ToString, @EqualsAndHashCode
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "tasks")
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    private String description;

    @Enumerated(EnumType.STRING)
    private TaskStatus status = TaskStatus.PENDING;

    @ManyToOne(fetch = FetchType.LAZY)   // Better for performance
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
}

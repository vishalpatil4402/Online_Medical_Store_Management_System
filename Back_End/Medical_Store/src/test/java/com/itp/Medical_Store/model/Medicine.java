package com.itp.Medical_Store.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "medicines")
public class Medicine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int medid;

    @Column(nullable = false, unique = true)
    private String name;

    private String category;

    @Column(nullable = false)
    private int quantity;

    @Column(nullable = false)
    private double price;


    @OneToMany(mappedBy = "medicine", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties({"medicine", "user", "payment", "hibernateLazyInitializer", "handler"})
    private List<Order> orders;
}

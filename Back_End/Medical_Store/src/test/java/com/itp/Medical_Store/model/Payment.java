package com.itp.Medical_Store.model;

import java.time.LocalDateTime;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int paymentid;

    private double amount;

    private String cardholderName;

    private LocalDateTime paymentDate;

    @Column(length = 20)
    private String cardNumber;

    @Column(length = 7)
    private String expiryDate;

    @Column(length = 4)
    private String cvv;

    @OneToMany(mappedBy = "payment", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JsonIgnoreProperties({"payment", "user", "medicine"})
    private List<Order> orders;
}

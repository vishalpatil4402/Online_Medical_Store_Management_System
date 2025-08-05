package com.itp.Medical_Store.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.itp.Medical_Store.model.Payment;
import com.itp.Medical_Store.model.User;

public interface PaymentRepository extends JpaRepository<Payment, Integer> {
	 List<Payment> findByPaymentDateBetween(LocalDateTime start, LocalDateTime end);
	 List<Payment> findByOrders_User(User user);
}

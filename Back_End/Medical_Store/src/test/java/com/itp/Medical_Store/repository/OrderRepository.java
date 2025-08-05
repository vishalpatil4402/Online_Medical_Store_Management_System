package com.itp.Medical_Store.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.itp.Medical_Store.model.Order;
import com.itp.Medical_Store.model.User;

public interface OrderRepository extends JpaRepository<Order, Integer> {
	List<Order> findByPaid(boolean paid);
	 List<Order> findByUser(User user);
}
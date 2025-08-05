package com.itp.Medical_Store.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itp.Medical_Store.exception.OrderNotFoundException;
import com.itp.Medical_Store.model.Medicine;
import com.itp.Medical_Store.model.Order;
import com.itp.Medical_Store.model.User;
import com.itp.Medical_Store.repository.MedicineRepository;
import com.itp.Medical_Store.repository.OrderRepository;
import com.itp.Medical_Store.repository.UserRepository;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private MedicineRepository medicineRepository;

    @Autowired
    private UserRepository userRepository;

    public Order placeOrder(Order order, int medid, int userid) {
        Medicine medicine = medicineRepository.findById(medid)
                .orElseThrow(() -> new RuntimeException("Medicine not found with ID: " + medid));

        User user = userRepository.findById(userid)
                .orElseThrow(() -> new RuntimeException("User not found with ID: " + userid));

    
        order.setMedicine(medicine);
        order.setUser(user);
        order.setOrderDate(LocalDate.now());
        order.setMedicineName(medicine.getName());

        order.setTotalPrice(order.getQuantity() * medicine.getPrice());


        return orderRepository.save(order);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order getOrderById(int orderId) {
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new OrderNotFoundException("Order with ID " + orderId + " not found"));
    }

    public void deleteOrder(int orderid) {
        orderRepository.deleteById(orderid);
    }
}

package com.itp.Medical_Store.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itp.Medical_Store.model.Order;
import com.itp.Medical_Store.model.Payment;
import com.itp.Medical_Store.repository.OrderRepository;
import com.itp.Medical_Store.repository.PaymentRepository;
import com.itp.Medical_Store.request.PaymentRequest;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private OrderService orderService;

    @Autowired
    private OrderRepository orderRepository;

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public List<Payment> getPaymentsBetweenDates(LocalDateTime startDate, LocalDateTime endDate) {
        return paymentRepository.findByPaymentDateBetween(startDate, endDate);
    }

    public Payment processCartPayment(PaymentRequest request) {
        List<Order> orders = new ArrayList<>();
        double total = 0;

        for (Integer orderId : request.getOrderIds()) {
            Order order = orderService.getOrderById(orderId);
            if (order == null) {
                throw new RuntimeException("Invalid Order ID: " + orderId);
            }
            orders.add(order);
            total += order.getTotalPrice();
        }

        Payment payment = new Payment();
        payment.setAmount(total);
        payment.setCardNumber(request.getCardNumber());
        payment.setCardholderName(request.getCardholderName());
        payment.setExpiryDate(request.getExpiryDate());
        payment.setCvv(request.getCvv());
        payment.setPaymentDate(LocalDateTime.now());

        Payment savedPayment = paymentRepository.save(payment);

        for (Order order : orders) {
            order.setPaid(true);
            order.setPayment(savedPayment);
            orderRepository.save(order);
        }

        savedPayment.setOrders(orders);
        return paymentRepository.save(savedPayment);
    }
}

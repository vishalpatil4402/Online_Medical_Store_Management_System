package com.itp.Medical_Store.controller;

import java.security.Principal;
import java.time.LocalDate;
import java.util.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.itp.Medical_Store.dto.CartItem;
import com.itp.Medical_Store.dto.CartOrderRequest;
import com.itp.Medical_Store.model.Medicine;
import com.itp.Medical_Store.model.Order;
import com.itp.Medical_Store.model.Payment;
import com.itp.Medical_Store.model.User;
import com.itp.Medical_Store.repository.*;
import com.itp.Medical_Store.service.OrderService;

@RestController
@RequestMapping("/api/order")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class OrderController {

    @Autowired private OrderService orderService;
    @Autowired private UserRepository userRepository;
    @Autowired private MedicineRepository medicineRepository;
    @Autowired private OrderRepository orderRepository;
    @Autowired private PaymentRepository paymentRepository;

    @PostMapping("/place-multiple")
    public ResponseEntity<?> placeMultipleOrders(@RequestBody CartOrderRequest cartRequest, Principal principal) {
        if (cartRequest.getItems() == null || cartRequest.getItems().isEmpty()) {
            return ResponseEntity.badRequest().body("Cart is empty or invalid format.");
        }

        User user = userRepository.findByUsername(principal.getName());
        List<Order> orders = new ArrayList<>();
        List<Integer> orderIds = new ArrayList<>();
        double totalPrice = 0;

        for (CartItem item : cartRequest.getItems()) {
            Optional<Medicine> medOpt = medicineRepository.findById(item.getMedid());
            if (medOpt.isEmpty()) {
                return ResponseEntity.badRequest().body("Invalid medicine ID: " + item.getMedid());
            }

            Medicine med = medOpt.get();
            if (med.getQuantity() < item.getQuantity()) {
                return ResponseEntity.badRequest().body("Insufficient stock for medicine: " + med.getName());
            }

            double itemTotal = med.getPrice() * item.getQuantity();

            Order order = new Order();
            order.setMedicine(med);
            order.setMedicineName(med.getName());
            order.setQuantity(item.getQuantity());
            order.setTotalPrice(itemTotal);
            order.setUser(user);
            order.setOrderDate(LocalDate.now());
            order.setPaid(false);

         
            order.setDeliveryAddress(cartRequest.getAddress());
            order.setDeliveryCity(cartRequest.getCity());
            order.setDeliveryState(cartRequest.getState());
            order.setDeliveryPincode(cartRequest.getPincode());
            order.setDeliveryPhone(cartRequest.getPhone());

    
            med.setQuantity(med.getQuantity() - item.getQuantity());
            medicineRepository.save(med);

            Order savedOrder = orderRepository.save(order);
            orders.add(savedOrder);
            orderIds.add(savedOrder.getOrderid());
            totalPrice += itemTotal;
        }

        return ResponseEntity.ok(Map.of(
                "orderCount", orders.size(),
                "totalPrice", totalPrice,
                "orderIds", orderIds,
                "message", "Order placed successfully"
        ));
    }

  
    @GetMapping("/showAllOrder")
    public ResponseEntity<?> getOrdersForCurrentUser(
            Principal principal,
            @RequestParam(required = false) String fromDate,
            @RequestParam(required = false) String toDate) {

        User user = userRepository.findByUsername(principal.getName());
        List<Order> allOrders = user.getUserType().equalsIgnoreCase("ADMIN")
                ? orderRepository.findAll()
                : orderRepository.findByUser(user);

        if (fromDate != null && toDate != null) {
            try {
                LocalDate from = LocalDate.parse(fromDate);
                LocalDate to = LocalDate.parse(toDate);

                allOrders = allOrders.stream()
                        .filter(order -> {
                            LocalDate date = order.getOrderDate();
                            return date != null && !date.isBefore(from) && !date.isAfter(to);
                        }).toList();

            } catch (Exception e) {
                return ResponseEntity.badRequest().body("Invalid date format. Use YYYY-MM-DD.");
            }
        }

        return ResponseEntity.ok(allOrders);
    }

 
    @GetMapping("/grouped-orders")
    public ResponseEntity<?> getGroupedOrdersByPayment(
            Principal principal,
            @RequestParam(required = false) String fromDate,
            @RequestParam(required = false) String toDate) {

        User user = userRepository.findByUsername(principal.getName());
        List<Payment> payments = user.getUserType().equalsIgnoreCase("ADMIN")
                ? paymentRepository.findAll()
                : paymentRepository.findByOrders_User(user);

        if (fromDate != null && toDate != null) {
            try {
                LocalDate from = LocalDate.parse(fromDate);
                LocalDate to = LocalDate.parse(toDate);

                payments = payments.stream()
                        .filter(payment -> {
                            LocalDate date = payment.getPaymentDate().toLocalDate();
                            return !date.isBefore(from) && !date.isAfter(to);
                        }).toList();

            } catch (Exception e) {
                return ResponseEntity.badRequest().body("Invalid date format. Use YYYY-MM-DD.");
            }
        }

        return ResponseEntity.ok(payments);
    }
}

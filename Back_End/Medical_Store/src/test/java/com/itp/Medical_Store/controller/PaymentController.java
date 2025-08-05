package com.itp.Medical_Store.controller;

import com.itp.Medical_Store.model.Payment;
import com.itp.Medical_Store.model.User;
import com.itp.Medical_Store.repository.PaymentRepository;
import com.itp.Medical_Store.repository.UserRepository;
import com.itp.Medical_Store.request.PaymentRequest;
import com.itp.Medical_Store.service.PaymentService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/payment")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PaymentRepository paymentRepository;

  
    @GetMapping("/history")
    public List<Payment> getPaymentHistory(
            Principal principal,
            @RequestParam(required = false) String fromDate,
            @RequestParam(required = false) String toDate) {

        User user = userRepository.findByUsername(principal.getName());

        List<Payment> payments = user.getUserType().equalsIgnoreCase("ADMIN")
                ? paymentRepository.findAll()
                : paymentRepository.findByOrders_User(user);

        if (fromDate != null && toDate != null) {
            LocalDate from = LocalDate.parse(fromDate);
            LocalDate to = LocalDate.parse(toDate);

            return payments.stream()
                    .filter(payment -> {
                        LocalDate date = payment.getPaymentDate().toLocalDate();
                        return !date.isBefore(from) && !date.isAfter(to);
                    }).toList();
        }

        return payments;
    }

  
    @PostMapping("/process-cart")
    public ResponseEntity<?> processCartPayment(@RequestBody PaymentRequest paymentRequest) {
        try {
            if (paymentRequest.getOrderIds() == null || paymentRequest.getOrderIds().isEmpty()) {
                return ResponseEntity.badRequest().body("Missing order IDs.");
            }

            Payment payment = paymentService.processCartPayment(paymentRequest);
            return ResponseEntity.ok(Map.of(
                    "message", "Cart payment successful",
                    "paymentId", payment.getPaymentid()
            ));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of(
                    "error", "Payment failed: " + e.getMessage()
            ));
        }
    }

  
    @GetMapping("/{id}")
    public ResponseEntity<?> getPaymentById(@PathVariable int id, Principal principal) {
        Payment payment = paymentRepository.findById(id).orElse(null);
        if (payment == null) return ResponseEntity.notFound().build();

        User user = userRepository.findByUsername(principal.getName());

        boolean isOwnerOrAdmin = user.getUserType().equalsIgnoreCase("ADMIN") ||
                payment.getOrders().stream().anyMatch(order -> order.getUser().getUserid() == user.getUserid());

        if (!isOwnerOrAdmin) {
            return ResponseEntity.status(403).body("Unauthorized access to receipt.");
        }

        return ResponseEntity.ok(payment);
    }
}

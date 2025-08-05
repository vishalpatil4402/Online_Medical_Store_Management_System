package com.itp.Medical_Store.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaymentRequest {
    private List<Integer> orderIds;
    private double totalPrice;
    private String cardNumber;
    private String cardholderName;
    private String expiryDate;
    private String cvv;
}

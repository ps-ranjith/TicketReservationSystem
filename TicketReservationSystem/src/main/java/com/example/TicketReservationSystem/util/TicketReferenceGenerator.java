package com.example.TicketReservationSystem.util;

import org.springframework.stereotype.Component;

@Component
public class TicketReferenceGenerator {

    public String generateReference() {

        String strRef = "TICKET-" + (int)(Math.random() * 100000);
        return strRef;
    }
}

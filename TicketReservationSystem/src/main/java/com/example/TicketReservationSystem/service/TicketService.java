package com.example.TicketReservationSystem.service;

import com.example.TicketReservationSystem.dto.TicketDTO;
import com.example.TicketReservationSystem.entity.Ticket;

import java.util.List;

public interface TicketService {

    Ticket createTicket(TicketDTO ticketDTO);
    List<Ticket> getAllTickets();
    Ticket getTicketById(Long id);
    Ticket updateTicket(Long id, TicketDTO ticketDTO);
    void deleteTicket(Long id);
    List<Ticket> getTicketsByStatus(String status);
    List<Ticket> getTicketsByPriority(String priority);
    List<Ticket> getTicketsByTitle(String title);
}

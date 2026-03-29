package com.example.TicketReservationSystem.controller;

import com.example.TicketReservationSystem.dto.TicketDTO;
import com.example.TicketReservationSystem.entity.Ticket;
import com.example.TicketReservationSystem.service.TicketServiceImp;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/tickets")
public class TicketController {

    private  TicketServiceImp ticketServiceImp;

    @Autowired
    public TicketController(TicketServiceImp ticketServiceImp) {
        this.ticketServiceImp = ticketServiceImp;
    }

    @PostMapping()
    public ResponseEntity<Ticket> createTicket(@Valid @RequestBody TicketDTO ticketDTO) {

        Ticket createdTicket = ticketServiceImp.createTicket(ticketDTO);
        return ResponseEntity.status(201).body(createdTicket);

    }

    @GetMapping()
    public ResponseEntity<List<Ticket>> getAllTickets() {

        List<Ticket> tickets = ticketServiceImp.getAllTickets();
        return new ResponseEntity<>( tickets , HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Ticket> getTicketById(@PathVariable Long id) {

        Ticket ticket = ticketServiceImp.getTicketById(id);
        return new ResponseEntity<>(ticket, HttpStatus.OK);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Ticket> updateTicket(@PathVariable Long id, @Valid @RequestBody TicketDTO ticketDTO) {

        Ticket updatedTicket = ticketServiceImp.updateTicket(id, ticketDTO);
        return new ResponseEntity<>(updatedTicket, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTicket(@PathVariable Long id) {

        ticketServiceImp.deleteTicket(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @GetMapping("/status")
    public ResponseEntity<List<Ticket>> getTicketsByStatus(@RequestParam String status) {

        List<Ticket> tickets = ticketServiceImp.getTicketsByStatus(status);
        return new ResponseEntity<>(tickets, HttpStatus.OK);
    }

    @GetMapping("/priority")
    public ResponseEntity<List<Ticket>> getTicketsByPriority(@RequestParam String priority){

        List<Ticket> tickets = ticketServiceImp.getTicketsByPriority(priority);
        return new ResponseEntity<>(tickets, HttpStatus.OK);
    }

    @GetMapping("/title")
    public ResponseEntity<List> getTicketsByTitle(@RequestParam String title){

        List<Ticket> tickets = ticketServiceImp.getTicketsByTitle(title);
        return new ResponseEntity<>(tickets,HttpStatus.OK);
    }
}

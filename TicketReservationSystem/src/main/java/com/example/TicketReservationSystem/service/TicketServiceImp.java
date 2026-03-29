package com.example.TicketReservationSystem.service;

import com.example.TicketReservationSystem.dto.TicketDTO;
import com.example.TicketReservationSystem.entity.Ticket;
import com.example.TicketReservationSystem.exception.TicketNotFoundException;
import com.example.TicketReservationSystem.repository.TicketRepository;
import com.example.TicketReservationSystem.util.TicketReferenceGenerator;
import org.slf4j.ILoggerFactory;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import javax.swing.border.TitledBorder;
import java.util.List;

@Service
public class TicketServiceImp implements TicketService{

    Logger lg = LoggerFactory.getLogger(TicketServiceImp.class);
    private final TicketRepository ticketRepository;
    private TicketReferenceGenerator ticketReferenceGenerator;

    public TicketServiceImp(TicketRepository ticketRepository, TicketReferenceGenerator ticketReferenceGenerator) {
        this.ticketRepository = ticketRepository;
        this.ticketReferenceGenerator = ticketReferenceGenerator;
    }

    public Ticket createTicket(TicketDTO ticketDTO) {
        Ticket ticket = new Ticket();

        ticket.setTitle(ticketDTO.getTitle());
        ticket.setDescription(ticketDTO.getDescription());
        ticket.setPriority(ticketDTO.getPriority());
        ticket.setStatus(ticketDTO.getStatus());
//        ticket.setCreatedDate(java.time.LocalDateTime.now());
        ticket.setEmailId(ticketDTO.getEmailId());
        String ticketNumber =  ticketReferenceGenerator.generateReference();
//        lg.info(ticketNumber);
        lg.info("Ticket Number : {}" ,ticketNumber);
//        System.out.print("Ticket Number :" + ticketNumber);
//        System.out.println();
        return ticketRepository.save(ticket);

    }

    public List<Ticket> getAllTickets() {

        return ticketRepository.findAll();
    }

    public Ticket getTicketById(Long id) {

        return ticketRepository.findById(id).orElseThrow(()-> new TicketNotFoundException(id));
    }

    public Ticket updateTicket(Long id, TicketDTO ticketDTO) {

        Ticket existingTicket = ticketRepository.findById(id).orElseThrow(()-> new TicketNotFoundException(id));

        existingTicket.setTitle(ticketDTO.getTitle());
        existingTicket.setDescription(ticketDTO.getDescription());
        existingTicket.setPriority(ticketDTO.getPriority());
        existingTicket.setStatus(ticketDTO.getStatus());
        existingTicket.setEmailId(ticketDTO.getEmailId());
//        existingTicket.setCreatedDate(java.time.LocalDateTime.now());

        return ticketRepository.save(existingTicket);
    }

    public void deleteTicket(Long id) {

        Ticket existingTicket = ticketRepository.findById(id).orElseThrow(()-> new TicketNotFoundException(id));

        ticketRepository.delete(existingTicket);
    }

    public List<Ticket> getTicketsByStatus(String status) {

        return ticketRepository.findByStatus(status);
    }

    public List<Ticket> getTicketsByPriority(String priority){

        return ticketRepository.findByPriority(priority);
    }

    public List<Ticket> getTicketsByTitle(String title){
        return ticketRepository.findByTitleContainingIgnoreCase(title);
    }
}

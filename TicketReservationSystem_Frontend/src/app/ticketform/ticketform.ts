import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Ticket } from '../../core/model/ticket.model';
import { TicketService } from '../../core/services/ticket.service';
import { MatDialog } from '@angular/material/dialog';
import { MessageDialogComponent } from '../message-dialog/message-dialog';

@Component({
  selector: 'app-ticketform',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './ticketform.html',
  styleUrl: './ticketform.css',
})
export class Ticketform implements OnInit {
  
  ticket: Ticket = {
    title: '',
    description: '',
    priority: 'LOW',
    status: 'OPEN',
    createdAt: new Date(),
    emailId: ''
  };

  isEdit = false;
  ticketId?: number;

  constructor( private route: ActivatedRoute, private router: Router, private ticketService: TicketService, private cdr : ChangeDetectorRef, private dialog : MatDialog ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');

      if (id) {
        this.isEdit = true;
        this.ticketId = Number(id);
        this.loadTicketData(this.ticketId);
      } 
      else {
        this.isEdit = false;
      }
    });
  }

  private loadTicketData(id: number) {
    this.ticketService.getTicketById(id).subscribe({
      next: (data) => {
        this.ticket = { ...data };         
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading ticket:', err);
        this.router.navigate(['/ticket']);
      }
    });
  }

  submit(form: NgForm) {
    if (form.invalid) 
      return;

    const request$ = (this.isEdit && this.ticketId)
      ? this.ticketService.updateTicket(this.ticketId, this.ticket)
      : this.ticketService.createTicket(this.ticket);
 
    request$.subscribe({
      next: () => {
        this.dialog.open(MessageDialogComponent, {
          width: '350px',
          data: {
            message: this.isEdit
              ? 'Ticket updated successfully'
              : 'Ticket created successfully'
          }
        });
        this.router.navigate(['/ticket']);
      },
      error: () => {
        this.dialog.open(MessageDialogComponent, {
          width: '350px',
          data: { message: 'Operation failed. Please try again.' }
        });
      }
    });
  }

  resetForm(form: NgForm) {
    const defaultTicket: Ticket = {
      title: '',
      description: '',
      emailId: '',
      priority: 'LOW',
      status: 'OPEN',
      createdAt: new Date()
    };

    this.ticket = { ...defaultTicket };

    form.resetForm(this.ticket);
  }

  cancel() {
    this.router.navigate(['/ticket']);
  }
}

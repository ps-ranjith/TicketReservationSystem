import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Ticket } from '../../core/model/ticket.model';
import { TicketService } from '../../core/services/ticket.service';
import { AuthService } from '../../core/services/auth.service';
import { ChangeDetectorRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ModelPopUpComponent } from '../model-pop-up/model-pop-up';
import { MessageDialogComponent } from '../message-dialog/message-dialog';
import { STATUS_LABEL_MAP, PRIORITY_LABEL_MAP } from '../../core/constants/ticket.constant';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './ticket.html',
  styleUrl: './ticket.css',
})
export class TicketComponent implements OnInit {

  ticketId: number | null = null;
  tickets: Ticket[] = [];
  ticket: Ticket = {
    title: '',
    description: '',
    priority: 'LOW',
    status: 'OPEN',
    createdAt: new Date(),
    emailId: ''
  };

  showForm: boolean = false;
  isEdit: boolean = false;

  errorMessage: string = '';
  successMessage: string = '';

  selectedStatus: string = 'ALL';
  selectedPriority: string = 'ALL';

  pageSize: number = 5;
  currentPage: number = 1;
  totalPages: number = 0;
  paginatedTickets: Ticket[] = [];

  searchTitle: string = '';

  sortColumn: keyof Ticket | '' = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  constructor(
    private ticketService: TicketService,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private dialog: MatDialog,
    public authService: AuthService   // ✅ injected for role-based rendering
  ) {}

  // ✅ Convenience getter used in the template
  get isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  ngOnInit() {
    this.fetAllTickets();
  }

  onStatusChange() {
    this.resetFiltersExcept('status');
    if (this.selectedStatus === 'ALL') {
      this.fetAllTickets();
    } else {
      this.fetchTicketsByStatus(this.selectedStatus);
      this.cdr.detectChanges();
    }
  }

  fetAllTickets() {
    this.errorMessage = '';
    this.successMessage = '';
    this.ticketService.getAllTickets().subscribe({
      next: (data: Ticket[]) => {
        this.tickets = [...data];
        this.applySortingIfAny();
        this.updatePagination();
        this.cdr.detectChanges();
        if (data.length === 0) {
          this.successMessage = 'No tickets available';
          this.cdr.detectChanges();
        }
      },
      error: () => {
        this.errorMessage = 'Failed to load tickets. Please try again.';
        this.cdr.detectChanges();
      }
    });
  }

  fetchTicketById(ticketId: number) {
    this.errorMessage = '';
    this.successMessage = '';
    this.ticketService.getTicketById(ticketId).subscribe({
      next: (data: Ticket) => {
        this.tickets = [data];
        this.applySortingIfAny();
        this.currentPage = 1;
        this.updatePagination();
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = `Ticket with ID ${ticketId} not found`;
        this.resetPagination();
        this.cdr.detectChanges();
        this.paginatedTickets = [];
        this.tickets = [];
      }
    });
  }

  fetchTicketsByStatus(status: string) {
    this.errorMessage = '';
    this.successMessage = '';
    this.ticketService.getTicketByStatus(status).subscribe({
      next: (data: Ticket[]) => {
        this.tickets = [...data];
        this.applySortingIfAny();
        this.updatePagination();
        this.cdr.detectChanges();
        if (data.length === 0) {
          this.successMessage = `No tickets found with status ${status}`;
          this.cdr.detectChanges();
        }
      },
      error: () => {
        this.errorMessage = 'Error fetching tickets by status';
        this.cdr.detectChanges();
      }
    });
  }

  submitSearch(form: NgForm) {
    if (this.ticketId !== null && this.ticketId > 0) {
      this.resetFiltersExcept('id');
      this.fetchTicketById(this.ticketId);
      return;
    }
    if (this.selectedStatus !== 'ALL') {
      this.fetchTicketsByStatus(this.selectedStatus);
      return;
    }
    if (this.selectedPriority !== 'ALL') {
      this.fetchTicketsByPriority(this.selectedPriority);
      return;
    }
    this.fetAllTickets();
  }

  editTicket(id: number | undefined) {
    if (!id) return;
    this.router.navigate(['/ticket/edit', id]);
  }

  deleteTicket(id: number) {
    this.ticketService.deleteTicket(id).subscribe({
      next: () => {
        this.tickets = this.tickets.filter(t => t.id !== id);
        this.cdr.detectChanges();
        this.fetAllTickets();
      },
      error: (error) => {
        console.error('Error deleting ticket:', error);
      }
    });
  }

  createTicket(form: NgForm) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    if (this.isEdit && this.ticket.id) {
      this.ticketService.updateTicket(this.ticket.id, this.ticket).subscribe(() => {
        this.resetForm(form);
      });
    } else {
      this.ticketService.createTicket(this.ticket).subscribe(data => {
        this.tickets.push(data);
        this.resetForm(form);
      });
    }
  }

  resetForm(form: NgForm) {
    form.resetForm();
    this.ticket = { title: '', description: '', priority: 'LOW', status: 'OPEN', createdAt: new Date(), emailId: '' };
    this.isEdit = false;
    this.showForm = false;
    this.fetAllTickets();
  }

  cancelForm(form: NgForm) {
    form.resetForm();
    this.ticket = { title: '', description: '', priority: 'LOW', status: 'OPEN', createdAt: new Date(), emailId: '' };
    this.showForm = false;
    this.isEdit = false;
  }

  openCreateForm() {
    this.router.navigate(['/ticket/create']);
  }

  openDeleteDialog(id: number | undefined) {
    if (!id) return;
    const dialogRef = this.dialog.open(ModelPopUpComponent, {
      width: '350px',
      data: { ticketId: id },
      disableClose: true
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.ticketService.deleteTicket(id).subscribe({
          next: () => {
            this.fetAllTickets();
            this.openSuccessDialog('Ticket deleted successfully');
          },
          error: () => {
            this.openSuccessDialog('Failed to delete ticket');
          }
        });
      }
    });
  }

  updatePagination() {
    this.totalPages = Math.ceil(this.tickets.length / this.pageSize);
    this.currentPage = Math.min(this.currentPage, this.totalPages || 1);
    this.applyPagination();
  }

  applyPagination() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    this.paginatedTickets = this.tickets.slice(startIndex, startIndex + this.pageSize);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) { this.currentPage++; this.applyPagination(); }
  }

  previousPage() {
    if (this.currentPage > 1) { this.currentPage--; this.applyPagination(); }
  }

  onPriorityChange() {
    this.resetFiltersExcept('priority');
    if (this.selectedPriority === 'ALL') { this.fetAllTickets(); }
    else { this.fetchTicketsByPriority(this.selectedPriority); }
  }

  fetchTicketsByPriority(priority: string) {
    this.errorMessage = '';
    this.successMessage = '';
    this.ticketService.getTicketsByPriority(priority).subscribe({
      next: (data: Ticket[]) => {
        this.tickets = [...data];
        this.applySortingIfAny();
        this.updatePagination();
        this.cdr.detectChanges();
        if (data.length === 0) { this.successMessage = `No tickets found with priority ${priority}`; }
      },
      error: () => { this.errorMessage = 'Error fetching tickets by priority'; }
    });
  }

  searchByTitle() {
    if (!this.searchTitle || this.searchTitle.trim().length === 0) {
      this.fetAllTickets();
      return;
    }
    this.errorMessage = '';
    this.successMessage = '';
    this.resetFiltersExcept('title');
    this.ticketService.getTicketsByTitle(this.searchTitle.trim()).subscribe({
      next: (data: Ticket[]) => {
        this.tickets = [...data];
        this.applySortingIfAny();
        this.currentPage = 1;
        this.updatePagination();
        this.cdr.detectChanges();
        if (data.length === 0) { this.successMessage = `No tickets found for "${this.searchTitle}"`; }
      },
      error: () => { this.errorMessage = 'Error searching tickets by title'; }
    });
  }

  sortBy(column: keyof Ticket) {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
    this.tickets.sort((a: any, b: any) => {
      let valueA = a[column];
      let valueB = b[column];
      if (valueA == null) return 1;
      if (valueB == null) return -1;
      if (typeof valueA === 'string') {
        return this.sortDirection === 'asc' ? valueA.localeCompare(valueB) : valueB.localeCompare(valueA);
      }
      return this.sortDirection === 'asc' ? valueA - valueB : valueB - valueA;
    });
    this.currentPage = 1;
    this.applyPagination();
  }

  applySortingIfAny() {
    if (this.sortColumn) { this.sortBy(this.sortColumn); }
  }

  openSuccessDialog(message: string) {
    this.dialog.open(MessageDialogComponent, { width: '350px', data: { message } });
  }

  resetFiltersExcept(except: 'status' | 'priority' | 'id' | 'title') {
    if (except !== 'status')   this.selectedStatus   = 'ALL';
    if (except !== 'priority') this.selectedPriority = 'ALL';
    if (except !== 'id')       this.ticketId         = null;
    if (except !== 'title')    this.searchTitle      = '';
  }

  resetPagination() {
    this.paginatedTickets = [];
    this.totalPages = 0;
    this.currentPage = 1;
  }

  getStatusLabel(status: string): string   { return STATUS_LABEL_MAP[status]   ?? status; }
  getPriorityLabel(priority: string): string { return PRIORITY_LABEL_MAP[priority] ?? priority; }
}

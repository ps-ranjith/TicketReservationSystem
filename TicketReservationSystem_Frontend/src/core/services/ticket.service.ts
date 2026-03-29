import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Ticket } from "../model/ticket.model";
import { environment } from "../../environment/environment";

@Injectable({
    providedIn: 'root'
})

export class TicketService {

    private baseUrl = environment.apiUrl;

    constructor(private http: HttpClient) {}

    createTicket(ticket: Ticket): Observable<Ticket> {
        return this.http.post<Ticket>(`${this.baseUrl}`, ticket);
    }

    getAllTickets(): Observable<Ticket[]> {
        return this.http.get<Ticket[]>(`${this.baseUrl}`);
    }

    getTicketById(id: number): Observable<Ticket> {
        return this.http.get<Ticket>(`${this.baseUrl}/${id}`);
    }

    getTicketByStatus(status: string): Observable<Ticket[]> {
        return this.http.get<Ticket[]>(`${this.baseUrl}/status?status=${status}`);
    }

    updateTicket(id: number, ticket: Ticket): Observable<Ticket> {
        return this.http.put<Ticket>(`${this.baseUrl}/${id}`, ticket);
    }

    deleteTicket(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    getTicketsByPriority(priority : string): Observable<Ticket[]>{
        return this.http.get<Ticket[]>(`${this.baseUrl}/priority?priority=${priority}`);
    }

    getTicketsByTitle(title : String): Observable<Ticket[]>{
        return this.http.get<Ticket[]>(`${this.baseUrl}/title?title=${title}`);
    }

}

import { Component,Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-message-dialog',
  standalone : true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  templateUrl: './message-dialog.html',
  styleUrl: './message-dialog.css',
})
export class MessageDialogComponent {

  constructor( private dialogRef : MatDialogRef<MessageDialogComponent>, @Inject(MAT_DIALOG_DATA) public data : { message :string } ){}

  close(){
    this.dialogRef.close();
  }
}

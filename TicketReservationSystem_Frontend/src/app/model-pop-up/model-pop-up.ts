import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-model-pop-up',
  standalone : true,
  imports: [CommonModule, MatButtonModule, MatDialogModule],
  templateUrl: './model-pop-up.html',
  styleUrl: './model-pop-up.css',
})
export class ModelPopUpComponent {

  constructor( private dialogRef : MatDialogRef<ModelPopUpComponent>, @Inject(MAT_DIALOG_DATA) public data: { ticketId: number} ){}

  no(){
    this.dialogRef.close(false);
  }

  yes(){
    this.dialogRef.close(true);    
  }

}

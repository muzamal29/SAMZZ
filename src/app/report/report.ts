import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [ CommonModule, ButtonModule, DialogModule ],
  templateUrl: './report.html',
  styleUrls: ['./report.css']
})
export class Report {
  @Input() student: any;

  private _visible = false;

  @Input()
  get visible(): boolean { return this._visible; }
  set visible(value: boolean) {
    this._visible = value;
    this.visibleChange.emit(this._visible);
  }

  @Output() visibleChange = new EventEmitter<boolean>();

  downloadPDF() {
    if (!this.student) return;

    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Student Report', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`Name: ${this.student.firstname} ${this.student.lastname}`, 20, 40);
    doc.text(`DOB: ${this.student.dob}`, 20, 50);
    doc.text(`Gender: ${this.student.gender}`, 20, 60);
    doc.text(`Subjects: ${this.student.subjects?.join(', ')}`, 20, 70);
    doc.text(`Comments: ${this.student.comments}`, 20, 80);
    doc.save(`${this.student.firstname}_${this.student.lastname}_Report.pdf`);
  }
}

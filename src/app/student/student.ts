import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { StudentService } from '../dashboard/apis/student-service';
import { firstValueFrom, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { Table } from '../dashboard/shared/table/table';
import { Form } from '../dashboard/shared/form/form';
import { FormsModule } from '@angular/forms';
import { Studentdata } from '../dashboard/interface/interface';

@Component({
  selector: 'app-student',
  imports: [Table,Form,FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {
   private cdr = inject(ChangeDetectorRef);
  private studentService = inject(StudentService);

  // students: any[] = [];
  editStudent: any = null;
  id: any;
  student$!: Observable<Studentdata[]>;
  ngOnInit() {
    this.loadStudents();
  }

  //  SIMPLE LOAD

loadStudents() {
  this.student$ = this.studentService.getAll();
}



  async addStudent(data: any) {
  await firstValueFrom(this.studentService.add(data));
  alert('Student Added Successfully');   //  you will SEE it
  this.loadStudents();
    this.cdr.detectChanges();
}

  //  UPDATE
  async updateStudent(data: any) {
    await firstValueFrom(this.studentService.update(data.id, data));
    this.editStudent = null;
    this.loadStudents();   
    this.cdr.detectChanges();  //  simple reload
  }

  //  DELETE
  async deleteStudent(id: any) {
    if (confirm('Are you sure?')) {
      await firstValueFrom(this.studentService.delete(id));
      this.loadStudents();  //  simple reload
      this.cdr.detectChanges();  
    }
  }

  edit(data: any) {
    this.editStudent = { ...data };
  }

  protected readonly router = inject(Router);
  gotodashboard() {
    this.router.navigate(['dashboard']);
  }

}

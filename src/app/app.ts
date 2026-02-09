import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule  } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { EmployeeModel } from './model/employee';
import { Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  employeeForm: FormGroup = new FormGroup({});
  employeeObj: EmployeeModel = new EmployeeModel();
  employeeList: EmployeeModel[] = [];

  constructor() {
    this.createForm()
    debugger;
    const oldData = localStorage.getItem("EmpData")
    if (oldData != null) {
      const parseData = JSON.parse(oldData)
      this.employeeList = parseData

    }
  }


  onReset() {
  this.employeeForm.reset({
    empId: 0
  });

  this.employeeForm.markAsPristine();
  this.employeeForm.markAsUntouched();
}



  createForm() {
    this.employeeForm = new FormGroup({
      empId: new FormControl(0),
      name: new FormControl('', Validators.required),
      emailId: new FormControl('', [Validators.required, Validators.email]),
      contactNo: new FormControl('', Validators.required),
      city: new FormControl(''),
      state: new FormControl(''),
      pinCode: new FormControl(''),
      address: new FormControl('')
    });

  }


  OnSave() {
    const newEmployee = this.employeeForm.value;

    if (this.employeeList.length > 0) {
      newEmployee.empId =
        Math.max(...this.employeeList.map(e => e.empId)) + 1;
    } else {
      newEmployee.empId = 1;
    }

    this.employeeList.unshift(newEmployee);
    localStorage.setItem("EmpData", JSON.stringify(this.employeeList));
    this.employeeForm.reset({ empId: 0 });
  }


  OnEdit(item: EmployeeModel) {
    this.employeeForm.patchValue({
      empId: item.empId,
      name: item.name,
      emailId: item.emailId,
      contactNo: item.contactNo,
      city: item.city,
      state: item.state,
      pinCode: item.pinCode,
      address: item.address
    });
  }

  OnUpdate() {
    const updatedEmployee = this.employeeForm.value;

    const index = this.employeeList.findIndex(
      emp => emp.empId === updatedEmployee.empId
    );

    if (index !== -1) {
      this.employeeList[index] = updatedEmployee;
      localStorage.setItem("EmpData", JSON.stringify(this.employeeList));
      this.employeeForm.reset({ empId: 0 });
    }
  }
OnDelete(id:number){
  const isDelete=confirm("Are you sure you want to Delete ?");
  if(isDelete){
    const index= this.employeeList.findIndex(m=>m.empId == id)
    this.employeeList.splice(index,1)
    localStorage.setItem("EmpData", JSON.stringify(this.employeeList));
  }
}
}


import { DecimalPipe } from '@angular/common';
import { Component, EventEmitter, Input, NO_ERRORS_SCHEMA, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-details',
  imports: [DecimalPipe, FormsModule],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css',
  schemas: [NO_ERRORS_SCHEMA]
})
export class UserDetails {
  editMode = false;
  @Input() id: number = 0;
  @Input() userObject: { id: number, name: string, age: number, address: string, pic: string, gender: string };
  @Input() name = 'Default';
  @Input() age = 45;
  @Input() address = 'Bharat';
  @Input() gender = 'male';
  @Input() pic = '';
  @Output() onupdate = new EventEmitter<any>();
  like = 'Army';
  highlighted = false;
  changeValue(event: any) {
    console.log('event', event);
    this.like = event.target.value;
    console.log('changed value of like to : ' + this.like);

  }
  highlight() {
    this.highlighted = !this.highlighted;
  }
  toggleEditMode() {
    this.editMode = !this.editMode;
  }
  informParent() {
    this.onupdate.emit({ name: this.name, gender: this.gender });
  }
  constructor() {
    this.userObject = { id: 0, name: '', age: 0, address: '', gender: '', pic: '' }
  }
  ngOnInit() {
    console.log('userObject', this.userObject);
    this.id = this.userObject.id;
    this.name = this.userObject.name;
    this.age = this.userObject.age;
    this.address = this.userObject.address;
    this.gender = this.userObject.gender;
    this.pic = this.userObject.pic;

    console.log("in ngOnInit() of userDetails ");
    console.log('name', this.name, this.age, this.address, this.gender)
  }

}

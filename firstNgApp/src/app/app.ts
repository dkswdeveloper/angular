import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserDetails } from './components/user-details/user-details';
import { FormsModule } from '@angular/forms';
import { AsyncPipe, CurrencyPipe, DatePipe, JsonPipe } from '@angular/common';
import { delay } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserDetails, FormsModule, DatePipe, CurrencyPipe,
    JsonPipe, AsyncPipe],
  templateUrl: './app.html',
  // template: `
  // <h1> This is the Content of App Component </h1>
  // `,
  styleUrl: './app.css'
})
export class App {
  delayedData$: Promise<string>;
  protected title = 'firstNgApp'
  today: Date = new Date();
  start = 0;
  pagesize = 4;
  allusers = [
    { id: 1, name: 'Arjit Utkarsh', address: 'Delhi', age: 22, gender: 'male', pic: 'images/male.jpg', edit: false },
    { id: 2, name: 'Vignaan', address: 'Hyderabad', age: 23, gender: 'male', pic: 'images/male.jpg', edit: true },
    { id: 3, name: 'Avni', address: 'Chandigarh', age: 21, gender: 'female', pic: 'images/female.jpg', edit: true },
    { id: 4, name: 'Deepak', address: 'Chandigarh', age: 21, gender: 'male', pic: 'images/male.jpg', edit: true },
    { id: 5, name: 'BhagyaShri', address: 'Chandigarh', age: 21, gender: 'female', pic: 'images/female.jpg', edit: true },
    { id: 6, name: 'BhagyaShri', address: 'Chandigarh', age: 21, gender: 'female', pic: 'images/female.jpg', edit: true },
    { id: 7, name: 'BhagyaShri', address: 'Chandigarh', age: 21, gender: 'female', pic: 'images/female.jpg', edit: true },
    { id: 8, name: 'BhagyaShri', address: 'Chandigarh', age: 21, gender: 'female', pic: 'images/female.jpg', edit: true },
    { id: 9, name: 'BhagyaShri', address: 'Chandigarh', age: 21, gender: 'female', pic: 'images/female.jpg', edit: true },
    { id: 10, name: 'BhagyaShri', address: 'Chandigarh', age: 21, gender: 'female', pic: 'images/female.jpg', edit: true }
  ]
  users: any[] = [];
  constructor() {
    this.delayedData$ = new Promise((resolve) =>
      setTimeout(() => resolve('This is data that will come later'), 4000));

    this.users = this.allusers.slice(this.start, this.start + this.pagesize);
    console.log('first user is ' + JSON.stringify(this.users[0]))
  }
  showPrevious() {
    this.start = this.start - this.pagesize;
    this.users = this.allusers.slice(this.start, this.start + this.pagesize);
  }
  showNext() {
    this.start = this.start + this.pagesize;
    this.users = this.allusers.slice(this.start, this.start + this.pagesize);
  }

  changeTitle() {
    this.title = "Changed Title";
  }
  parentAction(data: any) {
    console.log("parent action on data ", data);
    for (let i = 0; i < this.users.length; i++) {
      if (this.users[i].name == data.name) {
        this.users.splice(i, 1);
        break;
      }
    }

  }

}

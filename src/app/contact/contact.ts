import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  user = {
    name: '',
    email: '',
    message: '',
  };

  submitForm() {
    console.log(this.user);
    alert('Thank you! Your message has been sent.');

    this.user = {
      name: '',
      email: '',
      message: '',
    };
  }
}

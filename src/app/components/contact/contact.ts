import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RouterModule, FontAwesomeModule, CommonModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css'],
})
export class Contact {
  faStar = faStar;

  userData: string[] = ['UserName', 'UserAge', 'UserEmail', 'UserPassword'];
  focused: boolean[] = [false, false, false, false];

  onInput(index: number, event: Event) {
    const input = event.target as HTMLInputElement;
    this.focused[index] = input.value.length > 0;
  }
}

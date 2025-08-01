import { Component } from '@angular/core';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  faStar = faStar;
}

import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faStar, faPlus } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-portfolio',
  imports: [RouterModule, FontAwesomeModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
  faStar = faStar;
  faPlus = faPlus;

  images: string[] = [
    '../../../assets/imgi_1_port1.png',
    '../../../assets/imgi_2_port2.png',
    '../../../assets/imgi_3_port3.png',
    '../../../assets/imgi_1_port1.png',
    '../../../assets/imgi_2_port2.png',
    '../../../assets/imgi_3_port3.png',
  ];

  selectedImage: string | null = null;

  openImage(image: string) {
    this.selectedImage = image;
  }

  closeImage() {
    this.selectedImage = null;
  }
}

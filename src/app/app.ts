import { Component } from '@angular/core';
import { SalutationComponent } from './salutation/salutation'; // ← Nouveau 
import { ProfilComponent } from './profil/profil';
@Component({
  selector: 'app-root',
  imports: [ SalutationComponent , ProfilComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  prenom : string = "Ikram";
  noteMax : number = 20;
  estEtudiant : boolean =true;
}

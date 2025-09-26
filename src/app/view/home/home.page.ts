import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonButton, IonList, IonItem, IonLabel, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, createOutline, trashOutline } from 'ionicons/icons';
import { MusicasService, Musica } from 'src/app/service/musica.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonButton, IonList, IonItem, IonLabel, IonIcon
  ]
})
export class HomePage implements OnInit {
  musicas: Musica[] = [];

  constructor(
    private router: Router, 
    private musicasService: MusicasService
  ) {
    addIcons({ add, createOutline, trashOutline });
  }

  ngOnInit() {
    this.carregarMusicas();
  }

  ionViewWillEnter() {
    this.carregarMusicas();
  }

  carregarMusicas() {
    this.musicas = this.musicasService.obterMusicas();
  }

  irParaCadastrar() {
    this.router.navigate(['/cadastrar']);
  }

  editarMusica(musica: Musica, event: Event) {
    event.stopPropagation();
    this.router.navigate(['/detalhes', musica.id]);
  }

  excluirMusica(musica: Musica, event: Event) {
    event.stopPropagation();
    if (confirm(`Excluir "${musica.nome}" - ${musica.artista}?`)) {
      this.musicasService.excluirMusica(musica.id);
      this.carregarMusicas();
    }
  }
}
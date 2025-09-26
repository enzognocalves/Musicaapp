import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, 
  IonButton, IonList, IonItem, IonLabel, IonInput, 
  IonSelect, IonSelectOption, IonBackButton, IonButtons
} from '@ionic/angular/standalone';
import { MusicasService, Musica, NovaMusica } from 'src/app/service/musica.service';

@Component({
  selector: 'app-detalhes',
  templateUrl: './detalhes.page.html',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonButton, IonList, IonItem, IonLabel,
    IonInput, IonSelect, IonSelectOption, IonBackButton,
    IonButtons
  ]
})
export class DetalhesPage implements OnInit {
  musica: Musica | null = null;
  artista = '';
  nome = '';
  duracao = '';
  album = '';
  genero = '';
  generos = ['Pop','Rock','Hip Hop','Eletrônica','MPB','Sertanejo','Funk','R&B'];

  constructor(
    private route: ActivatedRoute, 
    private router: Router, 
    private musicasService: MusicasService
  ) {}

  ngOnInit() {
    this.carregarMusica();
  }

  carregarMusica() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const musicaEncontrada = this.musicasService.obterMusicaPorId(id);
    
    if (musicaEncontrada) {
      this.musica = musicaEncontrada;
      this.artista = this.musica.artista;
      this.nome = this.musica.nome;
      this.duracao = this.musica.duracao;
      this.album = this.musica.album;
      this.genero = this.musica.genero;
    } else {
      this.router.navigate(['/home']);
    }
  }

  // VALIDAÇÃO EM TEMPO REAL NO INPUT
  formatarDuracao(event: any) {
    let valor = event.target.value;
    
    // Remove caracteres não numéricos exceto :
    valor = valor.replace(/[^0-9:]/g, '');
    
    // Limita a 5 caracteres (MM:SS)
    if (valor.length > 5) {
      valor = valor.substring(0, 5);
    }
    
    // Auto-insere : após 2 dígitos
    if (valor.length === 2 && !valor.includes(':')) {
      valor = valor + ':';
    }
    
    this.duracao = valor;
  }

  salvarAlteracoes() {
    if (this.musica && this.artista && this.nome && this.duracao && this.album && this.genero) {
      
      // VALIDAÇÃO FINAL
      if (!this.musicasService.validarDuracao(this.duracao)) {
        alert('Formato de duração inválido!\nUse o formato MM:SS (ex: 3:45)\nMáximo: 59:59');
        return;
      }

      const musicaAtualizada: NovaMusica = { 
        artista: this.artista, 
        nome: this.nome, 
        duracao: this.duracao, 
        album: this.album, 
        genero: this.genero 
      };
      
      const resultado = this.musicasService.atualizarMusica(this.musica.id, musicaAtualizada);
      
      if (resultado.sucesso) {
        alert('Música atualizada com sucesso!');
        this.router.navigate(['/home']);
      } else {
        alert(resultado.mensagem || 'Erro ao atualizar música');
      }
    } else {
      alert('Preencha todos os campos.');
    }
  }

  excluirMusica() {
    if (this.musica && confirm(`Tem certeza que deseja excluir "${this.musica.nome}"?`)) {
      this.musicasService.excluirMusica(this.musica.id);
      this.router.navigate(['/home']);
    }
  }
}
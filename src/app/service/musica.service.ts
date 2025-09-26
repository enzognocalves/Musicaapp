import { Injectable } from '@angular/core';

export interface Musica {
  id: number;
  artista: string;
  nome: string;
  duracao: string;
  album: string;
  genero: string;
}

export type NovaMusica = Omit<Musica, 'id'>;

@Injectable({
  providedIn: 'root'
})
export class MusicasService {
  private storageKey = 'minha-playlist';
  private musicas: Musica[] = [];
  private nextId = 1;

  constructor() {
    this.carregarDoLocalStorage();
    
    if (this.musicas.length === 0) {
      this.musicas = [
        { id: 1, artista: "The Weeknd", nome: "Blinding Lights", duracao: "3:20", album: "After Hours", genero: "Pop" },
        { id: 2, artista: "Dua Lipa", nome: "Levitating", duracao: "3:23", album: "Future Nostalgia", genero: "Pop" }
      ];
      this.nextId = 3;
      this.salvarNoLocalStorage();
    }
  }

  // VALIDAÇÃO DA DURAÇÃO
  validarDuracao(duracao: string): boolean {
    const regex = /^[0-9]{1,2}:[0-9]{2}$/;
    return regex.test(duracao);
  }

  private carregarDoLocalStorage() {
    const dados = localStorage.getItem(this.storageKey);
    if (dados) {
      const parsed = JSON.parse(dados);
      this.musicas = parsed.musicas || [];
      this.nextId = parsed.nextId || 1;
    }
  }

  private salvarNoLocalStorage() {
    const dados = {
      musicas: this.musicas,
      nextId: this.nextId
    };
    localStorage.setItem(this.storageKey, JSON.stringify(dados));
  }

  adicionarMusica(musica: NovaMusica): {sucesso: boolean, mensagem?: string} {
    // VALIDAÇÃO ANTES DE ADICIONAR
    if (!this.validarDuracao(musica.duracao)) {
      return {sucesso: false, mensagem: 'Formato de duração inválido. Use MM:SS (ex: 3:45)'};
    }

    const novaMusica: Musica = {
      ...musica,
      id: this.nextId++
    };
    this.musicas.push(novaMusica);
    this.salvarNoLocalStorage();
    return {sucesso: true};
  }

  obterMusicas(): Musica[] {
    return [...this.musicas];
  }

  obterMusicaPorId(id: number): Musica | undefined {
    return this.musicas.find(m => m.id === id);
  }

  atualizarMusica(id: number, musicaAtualizada: NovaMusica): {sucesso: boolean, mensagem?: string} {
    // VALIDAÇÃO ANTES DE ATUALIZAR
    if (!this.validarDuracao(musicaAtualizada.duracao)) {
      return {sucesso: false, mensagem: 'Formato de duração inválido. Use MM:SS (ex: 3:45)'};
    }

    const index = this.musicas.findIndex(m => m.id === id);
    if (index !== -1) {
      this.musicas[index] = { ...musicaAtualizada, id };
      this.salvarNoLocalStorage();
      return {sucesso: true};
    }
    return {sucesso: false, mensagem: 'Música não encontrada'};
  }

  excluirMusica(id: number): boolean {
    const index = this.musicas.findIndex(m => m.id === id);
    if (index !== -1) {
      this.musicas.splice(index, 1);
      this.salvarNoLocalStorage();
      return true;
    }
    return false;
  }
}
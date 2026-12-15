import { Component, OnInit, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Post } from '../modelli/post';
import { PostService } from '../services/post-service';

@Component({
  imports: [JsonPipe],
  selector: 'app-posts',
  styleUrl: './posts.css',
  templateUrl: './posts.html'
})
export class Posts implements OnInit {
  private readonly postService = inject(PostService);

  readonly post = signal<Post | null>(null);
  readonly posts = signal<Post[]>([]);
  readonly loading = signal(false);
  readonly errore = signal<string | null>(null);
  readonly pagina = signal(1);

  ngOnInit(): void {
    this.caricaPagina(1);
  }

  caricaUno(numero: string): void {
    const id = Number(numero);
    if (!Number.isInteger(id) || id < 1) {
      this.errore.set('Inserisci un numero di post valido.');
      this.post.set(null);
      return;
    }

    this.inizia();
    this.postService.getPost(id).subscribe({
      next: (dato) => {
        this.post.set(dato);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => this.gestisciErrore(err)
    });
  }

  caricaTutti(): void {
    this.inizia();
    this.postService.getPosts().subscribe({
      next: (dati) => {
        this.posts.set(dati);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => this.gestisciErrore(err)
    });
  }

  caricaPagina(numeroPagina: number): void {
    if (numeroPagina < 1 || numeroPagina > 10 || this.loading()) {
      return;
    }

    this.inizia();
    this.postService.getPagina(numeroPagina).subscribe({
      next: (dati) => {
        this.posts.set(dati);
        this.pagina.set(numeroPagina);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => this.gestisciErrore(err)
    });
  }

  precedente(): void {
    this.caricaPagina(this.pagina() - 1);
  }

  successiva(): void {
    this.caricaPagina(this.pagina() + 1);
  }

  invia(): void {
    this.inizia();
    const nuovo = {
      userId: 1,
      title: 'Primo post da Angular',
      body: 'Inviato con HttpClient'
    };

    this.postService.addPost(nuovo).subscribe({
      next: (risposta) => {
        this.post.set(risposta);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => this.gestisciErrore(err)
    });
  }

  private inizia(): void {
    this.loading.set(true);
    this.errore.set(null);
  }

  private gestisciErrore(err: HttpErrorResponse): void {
    this.errore.set(`Errore ${err.status}: ${err.message}`);
    this.loading.set(false);
  }
}

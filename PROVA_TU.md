# Prova tu - livello 1: post a pagine

Ho completato l'esercizio di paginazione richiesto nella traccia.

## Modifica al servizio

`PostService` contiene il metodo `getPagina(pagina: number)`, che invia una GET a JSONPlaceholder passando i parametri `_page` e `_limit`:

```ts
getPagina(pagina: number): Observable<Post[]> {
  return this.http.get<Post[]>(this.baseUrl, {
    params: { _page: pagina, _limit: 10 }
  });
}
```

## Modifica alla pagina

La pagina `Posts` tiene il numero di pagina in un signal `pagina`. I pulsanti **Precedente** e **Successiva** richiamano `caricaPagina()`; il pulsante Precedente è disabilitato a pagina 1 e Successiva è disabilitato a pagina 10.

All'apertura viene caricata automaticamente la prima pagina.

## Verifica

- Pagina 1: richiesta `GET /posts?_page=1&_limit=10`, risultati 1–10.
- Pagina 2: richiesta `GET /posts?_page=2&_limit=10`, risultati 11–20.
- Pagina 10: richiesta `GET /posts?_page=10&_limit=10`, risultati 91–100.

Gli URL effettivi si possono controllare nella scheda **Network → Fetch/XHR** del browser. L'array mostrato viene sostituito a ogni cambio pagina e il numero viene aggiornato solo dopo una risposta corretta.

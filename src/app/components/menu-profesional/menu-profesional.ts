import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-menu-profesional',
  templateUrl: './menu-profesional.html',
})
export class MenuProfesional {
  private router = inject(Router);

  private url = toSignal(
    this.router.events.pipe(
      filter((evento) => evento instanceof NavigationEnd),
      map((evento) => evento.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  enLosNinos = computed(() => this.url().startsWith('/ninos'));
}

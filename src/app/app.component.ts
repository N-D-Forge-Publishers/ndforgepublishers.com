import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { RouteLoadingService } from './core/loading/route-loading.service';
import { PageSkeletonComponent } from './shared/loading/page-skeleton.component';
import { RouteErrorComponent } from './shared/loading/route-error.component';

@Component({
  selector: 'forge-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, PageSkeletonComponent, RouteErrorComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected readonly loading = inject(RouteLoadingService);
}

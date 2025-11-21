import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  private authService = inject(AuthService);
  private router = inject(Router);

  user$ = this.authService.currentUser$;
  isLoggingOut = false;
  errorMessage = '';

  onLogout(): void {
    this.isLoggingOut = true;
    this.errorMessage = '';

    this.authService.logout().subscribe({
      next: () => {
        this.isLoggingOut = false;
        this.router.navigateByUrl('/login');
      },
      error: (err) => {
        this.isLoggingOut = false;
        this.errorMessage =
          typeof err === 'string' ? err : 'Failed to log out.';
      },
    });
  }
}


import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TeamManager } from './team-manager/team-manager';

@Component({
  imports: [RouterOutlet, TeamManager],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('team-manager-app');
}
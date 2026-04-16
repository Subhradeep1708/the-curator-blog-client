import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CreatePost } from "./Components/create-post/create-post";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CreatePost],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('blog-client');
}

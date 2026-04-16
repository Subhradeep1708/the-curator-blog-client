import { Component, OnInit } from '@angular/core';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { UserModal } from '../user-modal/user-modal';
import { AuthService } from '../../Services/auth.service';
import { Router } from '@angular/router';
import { CreatePost } from "../create-post/create-post";

@Component({
  selector: 'app-navbar',
  imports: [InputTextModule, FloatLabelModule, UserModal, CreatePost],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  user: any = null;

  ngOnInit(): void {
    const data = localStorage.getItem('user');
    if (data) {
      this.user = JSON.parse(data);
    }
  }
}

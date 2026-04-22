import { Component, OnInit } from '@angular/core';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { UserModal } from '../user-modal/user-modal';
import { RouterModule } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-navbar',
  imports: [InputTextModule, FloatLabelModule, UserModal, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  user: any = null;
  ngOnInit(): void {
    // const data = localStorage.getItem('user');
    const token = localStorage.getItem('AccessToken');

    if (token) {
      const decoded = jwtDecode(token);
      this.user = decoded;
      // console.log(decoded);
    }

    // if (data) {
    //   this.user = JSON.parse(data);
    // }
  }
}

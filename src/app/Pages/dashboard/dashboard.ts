import { Component } from '@angular/core';
import { MainLayout } from '../../Components/main-layout/main-layout';
import { Footer } from '../../Components/footer/footer';
import { Navbar } from '../../Components/navbar/navbar';
import { CreatePost } from '../../Components/create-post/create-post';

@Component({
  selector: 'app-dashboard',
  imports: [MainLayout, Footer, Navbar, CreatePost],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  user = localStorage.getItem('user');

  

}

import { Component } from '@angular/core';
import { Navbar } from "../../Components/navbar/navbar";
import { Footer } from "../../Components/footer/footer";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  imports: [Navbar, RouterOutlet, Footer],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {}

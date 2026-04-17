import { ChangeDetectorRef, Component, inject, OnChanges, OnInit } from '@angular/core';
import { UserService } from '../../Services/user.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements  OnInit {
  // users = [
  //   {
  //     name: 'Elena Vance',
  //     role: 'Lead Archivist',
  //     image:
  //       'https://lh3.googleusercontent.com/aida-public/AB6AXuDc8r7uYUWLi8TYcrStF2LMV0aZVZkCEWgviw0gEesjtm-9D3_-bV2MkMGW7RRuNwT7IDKfmX2Ui2p--oSg9kXR9VOC_YpaaOCMVownvqFLvcVXPnetaY4rLtuJNeZyjxWkz9Sx-iU4EjNsMeI-mu_lU7zeI5J6sw74uJA_yEN8ZifaMpVy-ZLT-qIQEGQmpxnpsI4y0dK0-Pmzf_WaOU5kArqIAzTHuzPamVcVwuaIKuk45mj5RM1mPvHIXGT5RU_hJxZoyhWa_7w',
  //     description: 'Specializing in early 20th-century digital ephemera.',
  //   },
  //   {
  //     name: 'Julian Thorne',
  //     role: 'Visual Essayist',
  //     image:
  //       'https://lh3.googleusercontent.com/aida-public/AB6AXuD-9DQOp5EfELnR8uuOmTnsLpycjc6zw6_kLRj8KA3VyUlilRqhj63z5tJS1eM1La6yFvD7E1BdHC3ufeW4kbisB0gxTwT0MUepEfYVTDW8WSKSGDJK-IVzVTpUMhCRUWbge86JcMHsUjHC3eRYMeSgMCjoFxKLHH0eOKHHZ1QGJSY7vQ5_ZM-lGbUivRWswg_odPyP77tycz3K_aY2w0e8G3Pi7-CVZ5NVV1gKmXStngbHqL5aQTXbpfiSTIoJ0cdt7V9ahNYmLIY',
  //     description: 'Exploring cinematic light and architecture.',
  //   },
  // ];

  users: any[] = [];
  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef,
  ) {}
  ngOnInit() {
    this.fetchAllUsers();
  }

  fetchAllUsers() {
    this.userService.getAllUsers().subscribe({
      next: (res: any) => {
        console.log('FULL RESPONSE:', res);
        this.users = res.payload;
        console.log('Users:', this.users);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}

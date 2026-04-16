import { Component, inject } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { PostService } from '../../Services/post.service';
import { Dialog } from "primeng/dialog";

@Component({
  selector: 'app-delete-post',
  imports: [ButtonModule, ConfirmDialogModule, ToastModule, Dialog],
  templateUrl: './delete-post.html',
  styleUrl: './delete-post.css',
})
export class DeletePost {
  // private confirmationService = inject(ConfirmationService);
  // private messageService = inject(MessageService);

  // confirm2(event: Event) {
  //   this.confirmationService.confirm({
  //     target: event.target as EventTarget,
  //     message: 'Do you want to delete this record?',
  //     header: 'Danger Zone',
  //     icon: 'pi pi-info-circle',
  //     rejectLabel: 'Cancel',
  //     rejectButtonProps: {
  //       label: 'Cancel',
  //       severity: 'secondary',
  //       outlined: true,
  //     },
  //     acceptButtonProps: {
  //       label: 'Delete',
  //       severity: 'danger',
  //     },

  //     accept: () => {
  //       this.messageService.add({
  //         severity: 'info',
  //         summary: 'Confirmed',
  //         detail: 'Record deleted',
  //       });
  //     },
  //     reject: () => {
  //       this.messageService.add({
  //         severity: 'error',
  //         summary: 'Rejected',
  //         detail: 'You have rejected',
  //       });
  //     },
  //   });
  // }

  visible = false;
  postId: string | null = null;

  constructor(private postService: PostService) {}

  open(id: string) {
    this.postId = id;
    this.visible = true;
  }

  confirmDelete() {
    if (!this.postId) return;

    this.postService.deletePost(this.postId).subscribe({
      next: () => {
        alert('Post deleted!');
        this.visible = false;
        window.location.reload();
      },
      error: () => alert('Delete failed'),
    });
  }
}

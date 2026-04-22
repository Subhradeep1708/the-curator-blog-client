import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { PostService } from '../../Services/post.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { SelectModule } from 'primeng/select';

interface City {
  name: string;
  code: string;
}

@Component({
  selector: 'app-create-post',
  imports: [
    ReactiveFormsModule,
    DialogModule,
    InputTextModule,
    ButtonModule,
    AutoCompleteModule,
    FormsModule,
    SelectModule,
  ],
  templateUrl: './create-post.html',
  styleUrl: './create-post.css',
})
export class CreatePost {
  visible = false;
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private postService: PostService,
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      content: ['', Validators.required],
    });
  }

  open() {
    this.visible = true;
  }

  submit() {
    if (this.form.invalid) return;

    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const payload = {
      ...this.form.value,
      userId: user.id,
    };

    this.postService.createPost(payload).subscribe({
      next: () => {
        alert('Post created!');
        this.visible = false;
        this.form.reset();
      },
      error: () => alert('Failed to create post'),
    });
  }

  //  dropdown
  cities: City[] = [];
  selectedCity: City | undefined;

  ngOnInit() {
    this.cities = [
      { name: 'New York', code: 'NY' },
      { name: 'Rome', code: 'RM' },
      { name: 'London', code: 'LDN' },
      { name: 'Istanbul', code: 'IST' },
      { name: 'Paris', code: 'PRS' },
    ];
  }
}

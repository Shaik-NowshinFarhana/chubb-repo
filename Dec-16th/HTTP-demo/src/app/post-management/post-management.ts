import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Post, Postmanagement } from '../postmanagement';

@Component({
  selector: 'app-post-management',
  imports: [CommonModule],
  templateUrl: './post-management.html',
  styleUrl: './post-management.css',
})
export class PostManagement {
  postService = inject(Postmanagement);
  posts = signal<Post[]>([]);
  message = signal('');

  loadPosts() {
    this.postService.getPosts().subscribe({
      next: (data) => {
        this.posts.set(data);
        this.message.set('Posts loaded');
      },
      error: (err) => {
        console.log(err);
        this.message.set('Unable to load posts');
      },
    });
  }

  getPost(id: number) {
    this.postService.getPostById(id).subscribe({
      next: (data) => {
        console.log(data);
        this.message.set('Post found: ' + data.title);
      },
      error: (err) => {
        console.log(err);
        this.message.set('Post could not be retrieved');
      },
    });
  }

  addPost() {
    const newPost: Omit<Post, 'id'> = {
      title: 'New Post',
      body: 'NewPost',
      userId: 200,
    };

    this.postService.addPost(newPost).subscribe({
      next: (data) => {
        console.log('Created:', data);
        this.posts.update((oldPosts) => [
          ...oldPosts.filter((p) => p.id !== data.id),
          data,
        ]);
        this.message.set('Post created successfully');
      },
      error: (err) => console.log(err),
    });
  }

  updatePost(post: Post) {
    const updatedPost: Post = {
      ...post,
      title: 'Updated Post',
    };

    this.postService.updatePost(post.id, updatedPost).subscribe({
      next: (data) => {
        console.log('Updated:', data);
        this.posts.update((oldPosts) =>
          oldPosts.map((p) => (p.id === post.id ? data : p))
        );
        this.message.set('Post updated successfully');
      },
      error: (err) => console.log(err),
    });
  }

  patchPost(id: number) {
    this.postService
      .patchPost(id, {
        title: 'Updated Post',
      })
      .subscribe({
        next: (data) => {
          console.log('Patched:', data);
          this.posts.update((oldPosts) =>
            oldPosts.map((p) => (p.id === id ? data : p))
          );
          this.message.set('Post updated successfully');
        },
        error: (err) => console.log(err),
      });
  }

  deletePost(id: number) {
    this.postService.deletePost(id).subscribe({
      next: () => {
        console.log('Deleted:', dataOrVoid());
        this.posts.update((oldPosts) => oldPosts.filter((p) => p.id !== id));
        this.message.set('Post deleted successfully');
      },
      error: (err) => console.log(err),
    });
  }
}

function dataOrVoid() {
  return 'OK';
}
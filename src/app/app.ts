import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  // Toggle between Login & Register
  isLoginMode = true;

  username = '';
  password = '';
  confirmPassword = '';

  captchaText = '';
  userCaptchaInput = '';

  errorMessage = '';
  successMessage = '';

  constructor() {
    this.generateCaptcha();
  }

  // 🔐 Alphanumeric CAPTCHA
  generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    this.captchaText = '';
    for (let i = 0; i < 6; i++) {
      this.captchaText += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  }

  switchMode() {
    this.isLoginMode = !this.isLoginMode;
    this.clearMessages();
  }

  clearMessages() {
    this.errorMessage = '';
    this.successMessage = '';
  }

  // 📝 REGISTER USER
  register() {
    this.clearMessages();

    if (!this.username || !this.password || !this.confirmPassword) {
      this.errorMessage = 'All fields are required';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const userExists = users.find((u: any) => u.username === this.username);
    if (userExists) {
      this.errorMessage = 'Username already exists';
      return;
    }

    users.push({ username: this.username, password: this.password });
    localStorage.setItem('users', JSON.stringify(users));

    this.successMessage = 'Registration successful! You can now login.';
    this.switchMode();
  }

  // 🔑 LOGIN USER
  login() {
    this.clearMessages();

    if (!this.username || !this.password) {
      this.errorMessage = 'Please enter username and password';
      return;
    }

    if (this.userCaptchaInput !== this.captchaText) {
      this.errorMessage = 'Captcha is incorrect';
      this.generateCaptcha();
      this.userCaptchaInput = '';
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const validUser = users.find(
      (u: any) => u.username === this.username && u.password === this.password
    );

    if (validUser) {
      this.successMessage = 'Login successful!';
    } else {
      this.errorMessage = 'Invalid credentials';
      this.generateCaptcha();
      this.userCaptchaInput = '';
    }
  }
}

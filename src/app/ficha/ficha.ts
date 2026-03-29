import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ficha',
  imports: [CommonModule, FormsModule],
  templateUrl: './ficha.html',
  styleUrl: './ficha.css',
})
export class Ficha {
  dados: any;

  onSubmit(form: any) {
    if (form.value.senha !== form.value.confirmar) return;
    this.dados = form.value;
  }
}

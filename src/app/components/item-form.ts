import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface NewItemPayload { nombre: string; descripcion: string; }

@Component({
  selector: 'item-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './item-form.html'
})
export class ItemForm {
  @Output() crear = new EventEmitter<NewItemPayload>();
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', [Validators.required, this.minLen(5)]]
    });
  }

  minLen(min: number): ValidatorFn {
    return (c: AbstractControl): ValidationErrors | null =>
      c.value && c.value.length < min ? { minLen: { requiredLength: min } } : null;
  }

  submit() {
    if (this.form.valid) {
      this.crear.emit(this.form.value);
      this.form.reset();
    } else {
      this.form.markAllAsTouched();
    }
  }

  hasError(ctrl: string, err: string) {
    const control = this.form.get(ctrl);
    return control?.hasError(err) && control.touched;
  }
}

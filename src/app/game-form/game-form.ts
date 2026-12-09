import {afterNextRender, Component, computed, effect, ElementRef, inject, input, viewChild} from '@angular/core';
import {FormArray, FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {GameService} from '../services/game';
import {Router} from '@angular/router';
import {noWhitespaceValidator, timelineValidator} from '../customValidators';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-game-form',
  styleUrl: './game-form.css',
  templateUrl: './game-form.html',
})
export class GameForm {
  private fb=inject(FormBuilder)
  private service =inject(GameService)
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  id = input<string>();
  firstField=viewChild<ElementRef<HTMLInputElement>>('firstField');
  isEditMode = computed(() => !!this.id());

  gameForm=this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    genre: ['', [Validators.required, noWhitespaceValidator()]],
    copiesSold: [''],
    isOwned: [''],
    releaseYear: ['', Validators.required],
    remakeYear: [''],
    tags: this.fb.array([])
  },{validators: timelineValidator()})
  constructor() {
    //This is used because  it will make the input render in the DOM before it focuses.
    afterNextRender(()=>{
      this.firstField()?.nativeElement.focus();
    })
    effect(() => {
      let currentId = this.id();
      if (currentId) {
        const existingGame = this.service.gameList().find(g => g.gameID === currentId);
        if (existingGame) {
          this.gameForm.patchValue(existingGame as any);
        }
      }
    });
  }
  onSubmit(): void {
    if (this.gameForm.invalid) return;
    const value = this.gameForm.getRawValue();
    if (this.isEditMode()) {
      this.service.updateGame({ gameID: this.id()!, ...value as any });
      this.snackBar.open('Game updated', 'OK', { duration: 2500 });
      this.router.navigate(['/games', this.id()]);
    } else {
      this.service.addGame({ gameID: crypto.randomUUID(), ...value as any });
      this.snackBar.open('Game added', 'OK', { duration: 2500 });
      this.gameForm.reset({ releaseYear: 'false' });
    }
  }

  get tagsArray(): FormArray{
    return this.gameForm.get('tags') as FormArray;
  }

  addTagRow(): void{
    this.tagsArray.push(this.fb.control('',Validators.required))
  }
  removeTagRow(index:number):void{
    this.tagsArray.removeAt(index);
  }
}


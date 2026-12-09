import { effect, Injectable, signal } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class Saved {
  private savedIds = signal<string[]>(this.load('games.saved', []));
  ids = this.savedIds.asReadonly();
  sortBy = signal<string>(this.load('games.sortBy', 'title'));
  constructor() {
    effect(() => {
      try {
        localStorage.setItem('games.saved', JSON.stringify(this.savedIds()));
      } catch {}
    });
    effect(() => {
      try {
        localStorage.setItem('games.sortBy', JSON.stringify(this.sortBy()));
      } catch {}
    });
  }
  toggle(id: string): void {
    this.savedIds.update(list =>
      list.includes(id) ? list.filter(x => x !== id) : [...list, id]
    );
  }
  isSaved(id: string): boolean {
    return this.savedIds().includes(id);
  }
  private load<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
}

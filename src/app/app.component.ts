import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  editorsVisible = false;

  editorValues = [
    '<h2>Editor 1</h2><p>Escribe el contenido del primer editor.</p>',
    '<h2>Editor 2</h2><p>Escribe el contenido del segundo editor.</p>',
    '<h2>Editor 3</h2><p>Escribe el contenido del tercer editor.</p>',
    '<h2>Editor 4</h2><p>Escribe el contenido del cuarto editor.</p>'
  ];

  toggleEditors(): void {
    this.editorsVisible = !this.editorsVisible;
  }

  updateEditor(index: number, value: string): void {
    this.editorValues[index] = value;
  }

  trackEditorByIndex(index: number): number {
    return index;
  }
}

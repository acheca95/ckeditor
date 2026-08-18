import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { AppComponent } from './app.component';
import { TextEditorComponent } from './text-editor/text-editor.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule, CKEditorModule],
      declarations: [AppComponent, TextEditorComponent]
    }).compileComponents();
  });

  it('muestra los cuatro editores con el botón', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('app-text-editor').length).toBe(0);

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('.panel-tab');
    button.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-text-editor').length).toBe(4);
    expect(button.getAttribute('aria-expanded')).toBe('true');
  });
});

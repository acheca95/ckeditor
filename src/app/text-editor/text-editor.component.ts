import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  BlockQuote,
  Bold,
  ClassicEditor,
  EditorConfig,
  Essentials,
  Heading,
  Italic,
  Link,
  List,
  Paragraph,
  Underline,
  Undo
} from 'ckeditor5';

@Component({
  selector: 'app-text-editor',
  templateUrl: './text-editor.component.html',
  styleUrls: ['./text-editor.component.scss']
})
export class TextEditorComponent {
  @Input() label = 'Editor';
  @Input() value = '';
  @Output() valueChange = new EventEmitter<string>();

  readonly Editor = ClassicEditor;
  readonly editorConfig: EditorConfig = {
    plugins: [Essentials, Paragraph, Heading, Bold, Italic, Underline, Link, List, BlockQuote, Undo],
    toolbar: [
      'undo', 'redo', '|', 'heading', '|', 'bold', 'italic', 'underline', 'link', '|',
      'bulletedList', 'numberedList', 'blockQuote'
    ]
  };

  onValueChange(value: string): void {
    this.valueChange.emit(value);
  }
}

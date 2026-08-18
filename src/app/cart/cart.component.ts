import { HttpClient } from '@angular/common/http';
import { Component, OnInit, computed, signal } from '@angular/core';

interface CartItem {
  id: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
}

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  private readonly jsonUrl = 'assets/cart.json';

  readonly items = signal<CartItem[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  readonly itemCount = computed(() =>
    this.items().reduce((total, item) => total + item.quantity, 0)
  );

  readonly subtotal = computed(() =>
    this.items().reduce((total, item) => total + item.price * item.quantity, 0)
  );

  readonly tax = computed(() => this.subtotal() * 0.21);
  readonly total = computed(() => this.subtotal() + this.tax());

  constructor(private readonly http: HttpClient) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.loading.set(true);
    this.error.set('');

    this.http.get<CartItem[]>(this.jsonUrl).subscribe({
      next: items => {
        this.items.set(items);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar el carrito desde el archivo JSON.');
        this.loading.set(false);
      }
    });
  }

  changeQuantity(id: number, amount: number): void {
    this.items.update(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  }

  removeItem(id: number): void {
    this.items.update(items => items.filter(item => item.id !== id));
  }

  trackItemById(_index: number, item: CartItem): number {
    return item.id;
  }
}

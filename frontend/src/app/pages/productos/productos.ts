import { Component, OnInit } from '@angular/core';
import { ProductoService } from '../../services/producto.service';
import { ToastService } from '../../services/toast.service';
import { Producto } from '../../models/producto.model';
import { NgForm } from '@angular/forms';

declare var bootstrap: any;

@Component({
  selector: 'app-productos',
  standalone: false,
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class ProductosComponent implements OnInit {
  productos: Producto[] = [];
  productoForm: Producto = this.resetForm();
  productoEliminar: Producto | null = null;
  isEditing = false;
  loading = false;

  private modalAgregar: any;
  private modalEliminar: any;

  constructor(
    private productoService: ProductoService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.loadProductos();
  }

  ngAfterViewInit(): void {
    this.modalAgregar = new bootstrap.Modal(document.getElementById('modalProducto'));
    this.modalEliminar = new bootstrap.Modal(document.getElementById('modalEliminar'));
  }

  loadProductos(): void {
    this.loading = true;
    this.productoService.getAll().subscribe({
      next: (data) => {
        this.productos = data;
        this.loading = false;
      },
      error: (err) => {
        this.toastService.show('Error al cargar los productos', 'error');
        this.loading = false;
      }
    });
  }

  openCreate(): void {
    this.isEditing = false;
    this.productoForm = this.resetForm();
    this.modalAgregar.show();
  }

  openEdit(producto: Producto): void {
    this.isEditing = true;
    this.productoForm = { ...producto };
    this.modalAgregar.show();
  }

  openDelete(producto: Producto): void {
    this.productoEliminar = producto;
    this.modalEliminar.show();
  }

  saveProducto(form: NgForm): void {
    if (form.invalid) return;

    if (this.isEditing) {
      this.productoService.update(this.productoForm.id!, this.productoForm).subscribe({
        next: () => {
          this.toastService.show('Producto actualizado correctamente', 'success');
          this.modalAgregar.hide();
          this.loadProductos();
        },
        error: () => {
          this.toastService.show('Error al actualizar el producto', 'error');
        }
      });
    } else {
      this.productoService.create(this.productoForm).subscribe({
        next: () => {
          this.toastService.show('Producto creado correctamente', 'success');
          this.modalAgregar.hide();
          this.loadProductos();
        },
        error: () => {
          this.toastService.show('Error al crear el producto', 'error');
        }
      });
    }
  }

  confirmDelete(): void {
    if (!this.productoEliminar) return;

    this.productoService.delete(this.productoEliminar.id!).subscribe({
      next: () => {
        this.toastService.show('Producto eliminado correctamente', 'success');
        this.modalEliminar.hide();
        this.loadProductos();
      },
      error: () => {
        this.toastService.show('Error al eliminar el producto', 'error');
      }
    });
  }

  private resetForm(): Producto {
    return { nombre: '', descripcion: '', precio: 0, stock: 0 };
  }
}

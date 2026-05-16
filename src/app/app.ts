import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Curso } from './models/curso.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <header class="bg-dark text-white text-center py-4 mb-4 shadow-sm">
      <h2 class="fw-bold">📚 Sistema Web de Gestión de Cursos</h2>
      <p class="lead mb-0 text-light-50">Primer Parcial - Desarrollo de Aplicaciones Web Avanzado</p>
    </header>

    <div class="container">
      <div class="row">
        
        <div class="col-md-4 mb-4">
          <div class="card shadow-sm border-0">
            <div class="card-header bg-primary text-white py-3">
              <h5 class="mb-0 fw-semibold">Registrar Nuevo Curso</h5>
            </div>
            <div class="card-body p-4">
              <form (ngSubmit)="guardarCurso()">
                <div class="mb-3">
                  <label class="form-label fw-medium text-secondary">Nombre del Curso</label>
                  <input type="text" class="form-control py-2" name="nombre" [(ngModel)]="nuevoCurso.nombre" required placeholder="Ej. Programación Avanzada">
                </div>
                <div class="mb-3">
                  <label class="form-label fw-medium text-secondary">Docente Asignado</label>
                  <input type="text" class="form-control py-2" name="docente" [(ngModel)]="nuevoCurso.docente" required placeholder="Ej. Ing. Juan Pérez">
                </div>
                <div class="mb-4 form-check form-switch">
                  <input type="checkbox" class="form-check-input" id="activo" name="activo" [(ngModel)]="nuevoCurso.activo">
                  <label class="form-check-label fw-medium text-secondary" for="activo">¿Curso Activo?</label>
                </div>
                <button type="submit" class="btn btn-success w-100 py-2 fw-semibold shadow-sm">Agregar Curso</button>
              </form>
            </div>
          </div>
        </div>

        <div class="col-md-8">
          <div class="card shadow-sm border-0">
            <div class="card-header bg-secondary text-white py-3">
              <h5 class="mb-0 fw-semibold">Listado de Cursos Disponibles</h5>
            </div>
            <div class="card-body p-4">
              
              <div *ngIf="listaCursos.length === 0" class="alert alert-warning text-center border-0 py-3 shadow-sm" role="alert">
                ⚠️ No existen cursos registrados en el sistema actualmente.
              </div>

              <div *ngIf="listaCursos.length > 0" class="table-responsive">
                <table class="table table-hover align-middle border-0">
                  <thead class="table-dark">
                    <tr>
                      <th class="py-3 px-3">ID</th>
                      <th class="py-3">Curso</th>
                      <th class="py-3">Docente</th>
                      <th class="py-3">Estado</th>
                      <th class="py-3 text-center">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let curso of listaCursos">
                      <td class="px-3 fw-bold text-primary">#{{ curso.id }}</td>
                      <td class="fw-medium">{{ curso.nombre }}</td>
                      <td class="text-muted">{{ curso.docente }}</td>
                      <td>
                        <span class="badge px-3 py-2" [class.bg-success]="curso.activo" [class.bg-danger]="!curso.activo">
                          {{ curso.activo ? 'Activo' : 'Inactivo' }}
                        </span>
                      </td>
                      <td class="text-center">
                        <button class="btn btn-sm btn-outline-danger px-3 shadow-sm" (click)="eliminarCurso(curso.id)">
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>

    <footer class="bg-white text-center text-muted py-3 mt-5 border-top shadow-sm position-fixed bottom-0 w-100">
      <small class="fw-medium">Desarrollado Individualmente — © 2026 Entregable Académico</small>
    </footer>
  `
})
export class AppComponent {
  listaCursos: Curso[] = [
    { id: 1, nombre: 'Programación Web Avanzada', docente: 'Ing. Alex Rodríguez', activo: true },
    { id: 2, nombre: 'Bases de Datos II', docente: 'Ing. María Saltos', activo: true },
    { id: 3, nombre: 'Diseño de Interfaces', docente: 'Lcda. Ana Cueva', activo: false }
  ];

  nuevoCurso: Curso = {
    id: 0,
    nombre: '',
    docente: '',
    activo: true
  };

  guardarCurso(): void {
    if (this.nuevoCurso.nombre.trim() === '' || this.nuevoCurso.docente.trim() === '') {
      alert('Por favor, completa los campos requeridos antes de guardar.');
      return;
    }

    const nuevoId = this.listaCursos.length > 0 ? Math.max(...this.listaCursos.map(c => c.id)) + 1 : 1;
    
    this.listaCursos.push({
      id: nuevoId,
      nombre: this.nuevoCurso.nombre,
      docente: this.nuevoCurso.docente,
      activo: this.nuevoCurso.activo
    });

    this.nuevoCurso = { id: 0, nombre: '', docente: '', activo: true };
  }

  eliminarCurso(id: number): void {
    this.listaCursos = this.listaCursos.filter(c => c.id !== id);
  }
}
// src/models/Partido.ts
import { Equipo } from './Equipo';
import { Deporte } from './Deporte';
import { Resultado } from './Resultado';

export class Partido {
  readonly id: string;
  readonly local: Equipo;
  readonly visitante: Equipo;
  readonly deporte: Deporte;
  private _resultado?: Resultado;

  constructor(id: string, local: Equipo, visitante: Equipo, deporte: Deporte) {
    if (local.id === visitante.id) {
      throw new Error('El equipo local y visitante no pueden ser el mismo.');
    }
    this.id = id;
    this.local = local;
    this.visitante = visitante;
    this.deporte = deporte;
  }

  jugar(golesLocal: number, golesVisitante: number): boolean {
    if (!this.deporte.validar(this.local) || !this.deporte.validar(this.visitante)) {
      return false; 
    }
    this._resultado = new Resultado(golesLocal, golesVisitante);
    return true;
  }

  get resultado(): Resultado | undefined {
    return this._resultado;
  }

  toString(): string {
    const res = this._resultado ? `Resultado: ${this._resultado.toString()}` : 'Pendiente de jugar';
    return `${this.local.nombre} vs ${this.visitante.nombre} (${this.deporte.nombre}) - ${res}`;
  }
}
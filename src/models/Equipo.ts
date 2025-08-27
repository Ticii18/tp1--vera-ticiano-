import type { ICompetidor } from "../interfaces/ICompetidor";
import type { IIdentificable } from "../interfaces/IIdentificable";
import { Jugador } from "./Jugador";

export class Equipo implements ICompetidor, IIdentificable {
    readonly id:string;
    nombre:string;
    #jugadores:Jugador[]=[];

    constructor(id:string,nombre:string){
        this.id=id;
        this.nombre=nombre;
    }

    agregarJugador(jugador:Jugador): boolean{
        if (this.#jugadores.some(j=>j.id === jugador.id)){
            return false
        }
    this.#jugadores.push(jugador);
    return true
    }

    listarIntegrantes(): string[] {
        return this.#jugadores.map(j=>j.nombre);
    }

    toString(): string {
        return `Equipo ${this.nombre} - Jugadores: ${this.listarIntegrantes().join(", ")}`;
    }

    get cantidad(): number {
        return this.#jugadores.length;
    }
}
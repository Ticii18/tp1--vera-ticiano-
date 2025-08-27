import { Partido } from "./Partido";

export class Torneo {
    readonly id:string;
    nombre: string;
    #partidos:Partido[]=[];

    constructor (id:string, nombre:string){
        this.id = id;
        this.nombre = nombre;
    }
    programarPartido(partido:Partido): boolean {
        if (this.#partidos.some(p=>p.id === partido.id)){
            return false
        }
        this.#partidos.push(partido);
        return true
    }

    listarPartido(): string[]{
        return this.#partidos.map(p=>p.toString());
    }

    buscarPartido(id:string): Partido | undefined {
        return this.#partidos.find(p=>p.id === id);
    }
}
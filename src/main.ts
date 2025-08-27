// src/main.ts
import { Jugador } from './models/Jugador';
import { Equipo } from './models/Equipo';
import { Futbol } from './models/Futbol';
import { Basquet } from './models/Basquet';
import { Partido } from './models/Partido';
import { Torneo } from './models/Torneo';

// Crear jugadores
const j1 = new Jugador('j1', 'Lionel Messi', 36, 'Delantero');
const j2 = new Jugador('j2', 'Ángel Di María', 35, 'Volante');
const j3 = new Jugador('j3', 'Emiliano Martínez', 32, 'Arquero');
const j4 = new Jugador('j4', 'Facundo Campazzo', 32, 'Base');
const j5 = new Jugador('j5', 'Gabriel Deck', 28, 'Alero');

// Crear equipos
const equipoFutbol = new Equipo('e1', 'La Scaloneta');
equipoFutbol.agregarJugador(j1);
equipoFutbol.agregarJugador(j2);
equipoFutbol.agregarJugador(j3);

const equipoBasquet = new Equipo('e2', 'Los Gigantes');
equipoBasquet.agregarJugador(j4);
equipoBasquet.agregarJugador(j5);

// Validar cupos por deporte
const futbol = new Futbol();
const basquet = new Basquet();

console.log(`¿Equipo de fútbol válido? ${futbol.validar(equipoFutbol)}`); // true
console.log(`¿Equipo de básquet válido? ${basquet.validar(equipoBasquet)}`); // true

// Crear y jugar partidos
const partido1 = new Partido('p1', equipoFutbol, equipoBasquet, futbol);
const partido2 = new Partido('p2', equipoBasquet, equipoFutbol, basquet);

// Solo se puede jugar si ambos equipos cumplen el deporte
if (partido1.jugar(2, 1)) {
  console.log('Partido 1 jugado:', partido1.toString());
} else {
  console.log('No se pudo jugar el partido 1 (validación fallida)');
}

if (partido2.jugar(3, 2)) {
  console.log('Partido 2 jugado:', partido2.toString());
} else {
  console.log('No se pudo jugar el partido 2 (validación fallida)');
}

// Crear torneo y agregar partidos
const torneo = new Torneo('t1', 'Torneo Mixto');
torneo.programarPartido(partido1);
torneo.programarPartido(partido2);

// Listar partidos del torneo
console.log('\nPartidos del torneo:');
torneo.listarPartido().forEach(info => console.log(info));

// Demostrar polimorfismo
const deportes = [futbol, basquet];
const equipos = [equipoFutbol, equipoBasquet];
for (const deporte of deportes) {
  for (const equipo of equipos) {
    console.log(`¿${equipo.nombre} es válido para ${deporte.nombre}? ${deporte.validar(equipo)}`);
  }
}
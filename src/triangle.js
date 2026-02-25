import Conductor from '@meenie/band.js';

let conductor = new Conductor();

conductor.setTimeSignature(4, 4);
conductor.setTempo(180);


let piano = conductor.createInstrument('triangle');

piano.note('eighth', 'E4')
    .note('eighth', 'F#4')
    .note('eighth', 'G4')
    .note('eighth', 'A4')
    .note('quarter', 'F#4')
    .note('eighth', 'D4')
    .note('quarter', 'E4')

let player = conductor.finish();
export default() => {
    player.play()
}
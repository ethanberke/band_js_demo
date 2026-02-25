import Conductor from '@meenie/band.js';

let conductor = new Conductor();

conductor.setTimeSignature(4, 4);
conductor.setTempo(120);


let piano = conductor.createInstrument('sawtooth');

piano.note('eighth', 'C4')
    .note('eighth', 'D4')
    .note('eighth', 'E4')
    .note('eighth', 'F4')
    .note('eighth', 'G4')
    .note('eighth', 'A4')
    .note('eighth', 'B4')
    .note('eighth', 'C5')
    .note('eighth', 'B4')
    .note('eighth', 'A4')
    .note('eighth', 'G4')
    .note('eighth', 'F4')
    .note('eighth', 'E4')
    .note('eighth', 'D4')
    .note('quarter', 'C4');


let player = conductor.finish();
export default() => {
    player.play()
}
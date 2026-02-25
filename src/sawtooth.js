import Conductor from '@meenie/band.js';

let conductor = new Conductor();

conductor.setTimeSignature(4, 4);
conductor.setTempo(120);

let piano = conductor.createInstrument('sawtooth');

piano.note('tripletEighth', 'C4')
    .note('tripletEighth', 'E4')
    .note('tripletEighth', 'G4')
    .note('tripletEighth', 'B4')
    .note('tripletEighth', 'C5')
    .note('tripletEighth', 'A4')
    .note('tripletEighth', 'G4')
    .note('tripletEighth', 'D4')
    .note('tripletEighth', 'B3')
    .note('quarter', 'C4');

let player = conductor.finish();
export default() => {
    player.play()
}
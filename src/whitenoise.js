
import Conductor from '@meenie/band.js';

let conductor = new Conductor();

conductor.setTimeSignature(2, 2);
conductor.setTempo(180);

let drum = conductor.createInstrument('white', 'noises');

drum.note('eighth', 'A4')
    .rest('eighth')
    .rest('quarter')
    .note('tripletQuarter', 'A4')
    .rest('tripletQuarter')
    .note('tripletQuarter', 'A4')
    .note('eighth')
    .rest('eighth')
    .rest('quarter')
    .note('tripletQuarter')
    .rest('tripletQuarter')
    .note('tripletQuarter')
    .note('eighth')
    .rest('eighth')
    .rest('quarter')
    .note('tripletQuarter')
    .rest('tripletQuarter')
    .note('tripletQuarter')
    .note('eighth')
    .rest('eighth')
    .rest('quarter')
    .note('tripletQuarter')
    .rest('tripletQuarter')
    .note('tripletQuarter');

let player = conductor.finish();
export default() => {
    player.play()
}
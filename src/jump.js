import Conductor from '@meenie/band.js';

let conductor = new Conductor();

conductor.setTimeSignature(4, 4);
conductor.setTempo(123);


let rightHand = conductor.createInstrument('square', 'oscillators');
let rightHand2 = conductor.createInstrument('square', 'oscillators');
let rightHand3 = conductor.createInstrument('square', 'oscillators');

let leftHand = conductor.createInstrument('triangle', 'oscillators');
let leftHand2 = conductor.createInstrument('triangle', 'oscillators');


leftHand.setVolume(90);
rightHand.setVolume(40);

/**
 * Intro
**/

function firstFourBars() {
        // Bar 1
    rightHand.rest('quarter')
        .note('eighth', 'G4')
        .rest('quarter')
        .note('eighth', 'G4')
        .rest('quarter');

    rightHand2.rest('quarter')
        .note('eighth', 'B4')
        .rest('quarter')
        .note('eighth', 'C5')
        .rest('quarter');

    rightHand3.rest('quarter')
        .note('eighth', 'D5')
        .rest('quarter')
        .note('eighth', 'E5')
        .rest('quarter');


    leftHand.note('whole', 'C2')
    
    leftHand2.note('whole', 'C3')

    // Bar2
    rightHand.note('eighth', 'F4')
        .rest('quarter')
        .note('eighth', 'F4')
        .rest('eighth')
        .note('eighth', 'G4')
        .rest('eighth')
        .note('eighth', 'G4');

    rightHand2.note('eighth', 'A4')
        .rest('quarter')
        .note('eighth', 'A4')
        .rest('eighth')
        .note('eighth', 'B4')
        .rest('eighth')
        .note('eighth', 'B4'); 

    rightHand3.note('eighth', 'C5')
        .rest('quarter')
        .note('eighth', 'C5')
        .rest('eighth')
        .note('eighth', 'D5')
        .rest('eighth')
        .note('eighth', 'D5');

    leftHand.note('whole', 'C2')

    leftHand2.note('whole', 'C3')

    // Bar 3
    rightHand.note('quarter', 'G4')
        .note('eighth', 'G4')
        .rest('quarter')
        .note('eighth', 'F4')
        .rest('eighth')
        .note('eighth', 'C4');

    rightHand2.note('quarter', 'B4')
        .note('eighth', 'C5')
        .rest('quarter')
        .note('eighth', 'A4')
        .rest('eighth')
        .note('eighth', 'F4');

    rightHand3.note('quarter', 'D5')
        .note('eighth', 'E5')
        .rest('quarter')
        .note('eighth', 'C5')
        .rest('eighth')
        .note('eighth', 'A4');

    leftHand.note('dottedHalf', 'C2')
        .note('eighth', 'C2')
        .note('eighth', 'F1');

    leftHand2.note('dottedHalf', 'C3')
        .note('eighth', 'C3')
        .note('eighth', 'F2');

    //Bar 4
    rightHand.note('eighth', 'C4')
        .note('quarter', 'C4')
        .note('eighth', 'C4')
        .note('half', 'C4');

    rightHand2.note('eighth', 'F4')
        .note('quarter', 'E4')
        .note('eighth', 'D4')
        .note('half', 'D4');

    rightHand3.note('eighth', 'A4')
        .note('quarter', 'G4')
        .note('eighth', 'G4')
        .note('half', 'G4');

    leftHand.note('dottedQuarter', 'F1')
        .note('half', 'G1')
        .rest('eighth')

    leftHand2.note('dottedQuarter', 'F2')
        .note('half', 'G2')
        .rest('eighth')
}

firstFourBars();
firstFourBars();

//Bar 9
rightHand.rest('quarter')
    .note('eighth', 'F5')
    .rest('quarter')
    .note('eighth', 'F5')
    .rest('quarter');

rightHand2.rest('quarter')
    .note('eighth', 'A5')
    .rest('quarter')
    .note('eighth', 'A5')
    .rest('quarter');

rightHand3.rest('quarter')
    .note('eighth', 'C6')
    .rest('quarter')
    .note('eighth', 'C6')
    .rest('quarter');

leftHand.note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')

leftHand2.note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')

//Bar 10
rightHand.note('eighth', 'F5')
    .rest('quarter')
    .note('eighth', 'F5')
    .rest('quarter')
    .note('quarter', 'C5');

rightHand2.note('eighth', 'A5')
    .rest('quarter')
    .note('eighth', 'A5')
    .rest('quarter')
    .note('quarter', 'E5');


rightHand3.note('eighth', 'C6')
    .rest('quarter')
    .note('eighth', 'C6')
    .rest('quarter')
    .note('quarter', 'G5');

leftHand.note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')

leftHand2.note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')

//Bar 11
rightHand.rest('quarter')
    .note('eighth', 'F4')
    .rest('quarter')
    .note('eighth', 'C4')
    .rest('eighth')
    .note('eighth', 'C4');

rightHand2.rest('quarter')
    .note('eighth', 'A4')
    .rest('quarter')
    .note('eighth', 'F4')
    .rest('eighth')
    .note('eighth', 'F4');

rightHand3.rest('quarter')
    .note('eighth', 'C5')
    .rest('quarter')
    .note('eighth', 'A4')
    .rest('eighth')
    .note('eighth', 'A4');

leftHand.note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'C2')
    .note('eighth', 'F1')

leftHand2.note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'C3')
    .note('eighth', 'F2')
    
//Bar 12
rightHand.note('eighth', 'C4')
    .note('eighth', 'G4')
    .rest('eighth')
    .note('eighth', 'C4')
    .note('half', 'C4')

rightHand2.note('eighth', 'F4')
    .note('eighth', 'G4')
    .rest('eighth')
    .note('eighth', 'D4')
    .note('half', 'D4')

rightHand3.note('eighth', 'A4')
    .rest('eighth')
    .rest('eighth')
    .note('eighth', 'G4')
    .note('half', 'G4')

leftHand.note('eighth', 'C2')
    .note('eighth', 'F1')
    .note('eighth', 'F1')
    .note('eighth', 'F1')
    .note('eighth', 'G1')
    .note('eighth', 'G1')
    .note('eighth', 'G1')
    .note('eighth', 'G1')

leftHand2.note('eighth', 'C3')
    .note('eighth', 'F2')
    .note('eighth', 'F2')
    .note('eighth', 'F2')
    .note('eighth', 'G2')
    .note('eighth', 'G2')
    .note('eighth', 'G2')
    .note('eighth', 'G2')

let player = conductor.finish();
export default() => {
    player.play()
}
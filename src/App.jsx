import React, { useRef } from "react";

import spanishFlea from "./spanish_flea";
import jump from "./jump";
import sine from "./sine";
import square from "./square";
import sawtooth from "./sawtooth";
import triangle from "./triangle";
import whitenoise from "./whitenoise";

export default function App() {
  const currentPlayer = useRef(null);

  const playSong = (createSongFn) => {
    if (currentPlayer.current) {
      currentPlayer.current.stop();
    }

    const player = createSongFn();
    currentPlayer.current = player;
    player.play();
  };


  return (
    <div style={styles.container}>
      <h1>🎵 BandJS Demo</h1>


      <div style={styles.buttonRow}>

        <button onClick={() => playSong(square)}>
          Square
        </button>

        <button onClick={() => playSong(triangle)}>
          Triangle
        </button>

        <button onClick={() => playSong(sawtooth)}>
          Sawtooth
        </button>

        <button onClick={() => playSong(sine)}>
          Sine
        </button>

        <button onClick={() => playSong(whitenoise)}>
          White Noise
        </button>
      </div>
        <br></br>

        <div style={styles.buttonRow}>
        <button onClick={() => playSong(spanishFlea)}>
          Play Spanish Flea
        </button>

        <button onClick={() => playSong(jump)}>
          Play Jump
        </button>

      </div>

    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    fontFamily: "sans-serif"
  },
  buttonRow: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
  }
};
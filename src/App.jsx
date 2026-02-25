import React, { useRef } from "react";

import spanishFlea from "./spanish_flea";
import jump from "./jump";
import sine from "./sine";
import square from "./square";
import sawtooth from "./sawtooth";
import triangle from "./triangle";

export default function App() {
  const currentPlayer = useRef(null);

  const playSong = (createSongFn) => {
    // Stop any currently playing song
    if (currentPlayer.current) {
      currentPlayer.current.stop();
    }

    const player = createSongFn();
    currentPlayer.current = player;
    player.play();
  };

  const stopSong = () => {
    if (currentPlayer.current) {
      currentPlayer.current.stop();
      currentPlayer.current = null;
    }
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

        <br></br>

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
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "sans-serif"
  },
  buttonRow: {
    display: "flex",
    justifyContent: "center",
    gap: "20px"
  },
  stopButton: {
    backgroundColor: "red",
    color: "white",
    padding: "10px 20px"
  }
};
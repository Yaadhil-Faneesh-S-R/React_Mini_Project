import React, { Component } from "react";
import './Game.css';

class Game extends Component {
    constructor(props) {
        super(props);
        this.state = {
            playerVal: null,
            computerVal: null,
            playerScore: 0,
            compScore: 0,
        };
    }

    logic = (playerVal, computerVal) => {
        if (playerVal === computerVal) {
            return 0;
        } else if (
            (playerVal === "ROCK" && computerVal === "SCISSORS") ||
            (playerVal === "SCISSORS" && computerVal === "PAPER") ||
            (playerVal === "PAPER" && computerVal === "ROCK")
        ) {
            return 1;
        } else {
            return -1;
        }
    };

    decision = (playerChoice) => {
        const choices = ["ROCK", "PAPER", "SCISSORS"];
        const compChoice = choices[Math.floor(Math.random() * choices.length)];
        const val = this.logic(playerChoice, compChoice);

        if (val === 1) {
            this.setState({
                playerVal: playerChoice,
                computerVal: compChoice,
                playerScore: this.state.playerScore + 1,
            });
        } else if (val === -1) {
            this.setState({
                playerVal: playerChoice,
                computerVal: compChoice,
                compScore: this.state.compScore + 1,
            });
        } else {
            this.setState({
                playerVal: playerChoice,
                computerVal: compChoice,
            });
        }
    };

    render() {
        const { playerVal, computerVal, playerScore, compScore } = this.state;
        return (
            <div className="container">
                <h1>Rock, Paper, Scissors</h1>
                <div>
                    <button onClick={() => this.decision("ROCK")}>
                        <img src="/images/rock.png" alt="Rock" width="100" />
                    </button>
                    <button onClick={() => this.decision("PAPER")}>
                        <img src="/images/paper.png" alt="Paper" width="100" />
                    </button>
                    <button onClick={() => this.decision("SCISSORS")}>
                        <img src="/images/scissors.png" alt="Scissors" width="100" />
                    </button>
                </div>
                <div className="content">
                    <p>Your choice: {playerVal}</p>
                    <p>Computer's choice: {computerVal}</p>
                    <h2>Your Score: {playerScore}</h2>
                    <h2>Computer Score: {compScore}</h2>
                </div>

                {/* Battle Section */}
                <div className="battle-field">
                    {playerVal && computerVal && (
                        <>
                            <div className="player-choice">
                                <img src={`/images/${playerVal.toLowerCase()}.png`} alt={playerVal} width="120" />
                            </div>
                            <div className="vs">VS</div>
                            <div className="computer-choice">
                                <img src={`/images/${computerVal.toLowerCase()}.png`} alt={computerVal} width="120" />
                            </div>
                        </>
                    )}
                </div>
            </div>
        );
    }
}

export default Game;

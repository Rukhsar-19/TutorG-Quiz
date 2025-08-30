import React from "react";
import { useEffect, useState } from "react";
import "../Styles/Quiz.css";
import outclass from "../Assests/outclass.webp";
import cancel from "../Assests/cancel.webp";
import correct from "../Assests/correct.webp";
import circlegrey from "../Assests/circlegrey.webp";
import time from "../Assests/time.webp";
const Quiz = () => {
  const [time, setTime] = useState(30);

  useEffect(() => {
    if (time > 0) {
      const timer = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [time]);

  return (
    <section className="quiz">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 col-12">
            <div className="quiz-page">
              <button className="leftarrow-btn">
                <i className="ri-arrow-left-line"></i>
                <span className="btn-txt">Quiz</span>
              </button>
            </div>
          </div>
          <div className="col-lg-8 col-12">
            <div className="quiz-cells">
              <p className="cells-head">Cells</p>
              <div className="outclass">
                <img src={outclass} width={30} />
                <p className="outclasstitle">Out-Class</p>
              </div>
              <p className="attempt-title">4 / 8 Correctly Attempted</p>
              <p className="question-content">
                What is the process by which cells convert light energy into
                chemical energy (in plants)?
              </p>
              <div className="question-block cross-icon">
                <p className="option">Respiration</p>
                <img src={cancel} className="cancelicon" />
              </div>
              <div className="question-block">
                <p className="option">Photosynthesis</p>
                <img src={correct} className="cancelicon" />
              </div>
              <div className="question-block">
                <p className="option">Fermentation</p>
                <img src={circlegrey} className="cancelicon" />
              </div>
              <div className="question-block">
                <p className="option">Diffusion</p>
                <img src={circlegrey} className="cancelicon" />
              </div>
              <div className="quiz-btns">
                <button className="common-btns">Skip</button>
                <button className="common-btns primary-btn">Next</button>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-12">
            <div className="row  justify-content-center">
              <div className="col-lg-12">
                <div className="timer-parent">
                  <div className="circle">
                    <div className="number">{time}</div>
                  </div>
                  <p className="timer-head">Time Remaining</p>
                </div>
              </div>

              <div className="col-lg-12 col-12">
                <div className="questions-detail">
                  <div className="question-no correct-icon">
                    <p className="question-head">Question: 01</p>
                    <img src={correct} className="question-option" width={27} />
                  </div>
                  <div className="question-no correct-icon">
                    <p className="question-head">Question: 02</p>
                    <img src={correct} className="question-option" width={27} />
                  </div>
                  <div className="question-no cross-icon">
                    <p className="question-head">Question: 03</p>
                    <img src={cancel} className="question-option" width={27} />
                  </div>
                  <div className="question-no active">
                    <p className="question-title">Question: 04</p>
                  </div>
                  <div className="question-no">
                    <p className="question-title">Question: 05</p>
                  </div>
                  <div className="question-no">
                    <p className="question-title">Question: 06</p>
                  </div>
                  <div className="question-no">
                    <p className="question-title">Question: 07</p>
                  </div>
                  <div className="question-no">
                    <p className="question-title">Question: 08</p>
                  </div>
                  <div className="question-no">
                    <p className="question-title">Question: 09</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Quiz;

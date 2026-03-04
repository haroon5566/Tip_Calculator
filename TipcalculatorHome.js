import React, { useState } from "react";
import "../../Assets/Styles/Tipcalculator.css";
import logo from "../../Assets/Tipcalculator-imgs/logo.svg";
import person from "../../Assets/Tipcalculator-imgs/icon-person.svg";
import { BiDollar } from "react-icons/bi";




const TipcalculatorHome = () => {
  const [bill, setBill] = useState("");
  const [people, setPeople] = useState("");
  const [tipPercent, setTipPercent] = useState(0);
  const [isCustom, setIsCustom] = useState(false);
  const [customTip, setCustomTip] = useState("");
  const [resetActive, setResetActive] = useState(false);

  const billValue = Number(bill);
  const peopleValue = Number(people);

  const tipAmount =
    peopleValue > 0
      ? ((billValue * tipPercent) / 100) / peopleValue
      : 0;

  const totalAmount =
    peopleValue > 0
      ? billValue / peopleValue + tipAmount
      : 0;

  const resetHandler = () => {
    setResetActive(true);

    setBill("");
    setPeople("");
    setTipPercent(0);
    setCustomTip("");
    setIsCustom(false);

    setTimeout(() => {
      setResetActive(false);
    }, 200);
  };

  return (
    <>
      <div className="Tipcalculator">
        <div className="logo-img">
          <img src={logo} alt="" />
        </div>

        <div className="main-sec">
          {/* LEFT */}
          <div className="sec1">
            {/* Bill */}
            <div className="bill-text">
              <p style={{color:"grey"}}>Bill</p>
              <div className="bar-text">
                <BiDollar color="grey" />
                <input
                  type="number"
                  value={bill}
                  onChange={(e) => setBill(e.target.value)}
                  style={{ color: "transparent", caretColor: "grey",textAlign:"right" }}
                />
                <p style={{ color: "hsl(183, 100%, 15%)" }}>{bill || 0}</p>
              </div>
            </div>

            {/* Tip */}
            <div className="select-tip">
              <p style={{color:"grey"}}>Select Tip %</p>

              <div className="tip-btns">
                {[5, 10, 15].map((tip) => (
                  <button
                    key={tip}
                    className={
                      tipPercent === tip && !isCustom ? "active-tip" : ""
                    }
                    onClick={() => {
                      setTipPercent(tip);
                      setIsCustom(false);
                    }}
                  >
                    {tip}%
                  </button>
                ))}
              </div>

              <div className="tip-btns">
                {[25, 50].map((tip) => (
                  <button
                    key={tip}
                    className={
                      tipPercent === tip && !isCustom ? "active-tip" : ""
                    }
                    onClick={() => {
                      setTipPercent(tip);
                      setIsCustom(false);
                    }}
                  >
                    {tip}%
                  </button>
                ))}

                {!isCustom ? (
                  <button  onClick={() => setIsCustom(true)}>Custom</button>
                ) : (
                  <input
                    type="number"
                    className="custom-input"
                    placeholder="Custom"
                    autoFocus
                    value={customTip}
                    onChange={(e) => {
                      setCustomTip(e.target.value);
                      setTipPercent(Number(e.target.value))
                     
                    }}
                    style={{textAlign:"right"}}
                  />
                )}
              </div>
            </div>

            {/* People */}
            <div className="Numbers">
              <p style={{color:"grey"}}>Number of People</p>
              <div className="Numbers-bar">
                <img src={person} alt="" />
                <input
                  type="number"
                  value={people}
                  onChange={(e) => setPeople(e.target.value)}
                  style={{ color: "transparent", caretColor: "grey",textAlign:"right" }}
                />
                <p style={{ color: "hsl(183, 100%, 15%)" }}>{people || 0}</p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="sec2">
            <div className="amount">
              <div className="Tip-amount">
                <div className="Amount">
                  <p style={{ color: "white" }}>Tip Amount</p>
                  <p style={{ color: "grey" }}>/ person</p>
                </div>
                <div className="value">
                  <BiDollar />
                  <p style={{ fontSize: "30px" }}>
                    {tipAmount.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="Total-value">
                <div className="Total">
                  <p style={{ color: "white" }}>Total</p>
                  <p style={{ color: "grey" }}>/ person</p>
                </div>
                <div className="value">
                  <BiDollar />
                  <p style={{ fontSize: "30px" }}>
                    {totalAmount.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            <div className="reset-btn">
              <button
                className={resetActive ? "reset-active" : ""}
                onClick={resetHandler}
              >
                RESET
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TipcalculatorHome;
 
import styles from "./MobileStep.module.css";
import logo from "../../../assets/images/logo.svg";

const MobileStep = () => {
  return (
    <>
      <div className={styles.container}>
        <img src={logo} alt="" />
        <h2>Enter mobile number</h2>
        {/* input + button */}
      </div>
    </>
  );
};

export default MobileStep;

import React, {useContext} from "react";
import "./Footer.scss";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function Footer() {
const {isDark} = useContext(StyleContext);

return (
<Fade bottom duration={1000} distance="5px">
<div className="footer-div">
<p className={isDark ? "dark-mode footer-text" : "footer-text"}>
© {new Date().getFullYear()} Sumit Kakde.
</p>

    <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
      Let's connect:{" "}
      <a href="mailto:sbkakde11@gmail.com">
        sbkakde11@gmail.com
      </a>
    </p>

    <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
      <a href="https://github.com/sumit-kakde" target="_blank" rel="noreferrer">
        GitHub
      </a>
      {" | "}
      <a href="https://www.linkedin.com/in/sumit-kakde/" target="_blank" rel="noreferrer">
        LinkedIn
      </a>
    </p>
  </div>
</Fade>

);
}
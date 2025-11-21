import { Link, useNavigate } from "react-router-dom";
import "./assets/nav.css";
const Nav = () => {
  const nav = useNavigate();

  return (
    <div className="links">
      <h1 onClick={() => nav("/")}>B</h1>
      <Link className="link" to="./1">
        link1
      </Link>
      <Link className="link" to="./2">
        link2
      </Link>
      <Link className="link" to="./OurImpact">
        link3
      </Link>
      <Link className="link" to="./OurImpact">
        link4
      </Link>
    </div>
  );
};
export default Nav;

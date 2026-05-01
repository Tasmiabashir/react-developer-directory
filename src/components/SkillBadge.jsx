import PropTypes from "prop-types";
import "./SkillBadge.css";

function SkillBadge({ skill }) {
  return <span className="skill-badge">{skill}</span>;
}

SkillBadge.propTypes = {
  skill: PropTypes.string.isRequired,
};

export default SkillBadge;

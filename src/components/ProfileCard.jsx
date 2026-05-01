import { useState } from "react";
import PropTypes from "prop-types";
import SkillBadge from "./SkillBadge";
import "./ProfileCard.css";

function ProfileCard({
  name = "Anonymous",
  role = "Developer",
  location = "Pakistan",
  experience = 0,
  isAvailable = true,
  skills = [],
}) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [followCount, setFollowCount] = useState(128);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showSkills, setShowSkills] = useState(true);
  const [likeCount, setlikeCount] = useState(0);


  function handleFollow() {
    setIsFollowing((prev) => !prev);
    setFollowCount((prev) => (isFollowing ? prev - 1 : prev + 1));
  }

  function handleBookmark() {
    setIsBookmarked((prev) => !prev);
  }

  function handleToggleSkills() {
    setShowSkills((prev) => !prev);
  }
  function handleLike() {
    setlikeCount((prev) => prev + 1);
  }

  return (
    <div className="card">
      <div className="card-top-row">
        <button
          className={isBookmarked ? "btn-bookmark bookmarked" : "btn-bookmark"}
          onClick={handleBookmark}
          title={isBookmarked ? "Remove bookmark" : "Bookmark"}
        >
          {isBookmarked ? "🔖" : "🏷️"}
        </button>
      </div>

      <div className="avatar">{name.charAt(0)}</div>

      <h2 className="card-name">{name}</h2>
      <p className="card-role">{role}</p>
      <p className="card-location">📍 {location}</p>
      <p className="card-experience">
        💼 {experience} {experience === 1 ? "year" : "years"} experience
      </p>

      <span className={isAvailable ? "badge badge-available" : "badge badge-unavailable"}>
        {isAvailable ? "🟢 Available" : "🔴 Not Available"}
      </span>

      <p className="follow-count">{followCount} Followers</p>

      <button className={isFollowing ? "btn btn-unfollow" : "btn btn-follow"} onClick={handleFollow}>
        {isFollowing ? "✅ Following" : "➕ Follow"}
      </button>

      <button className="btn btn-toggle" onClick={handleToggleSkills}>
        {showSkills ? "🔼 Hide Skills" : "🔽 Show Skills"}
      </button>

      {showSkills && (
        <div className="skills-container">
          {skills.map((skill) => (
            <SkillBadge key={skill} skill={skill} />
          ))}
        </div>
      )}
      <button className="btn btn-like" onClick={handleLike}>{likeCount} 🤍</button>
    </div>
  );
}

ProfileCard.propTypes = {
  name: PropTypes.string.isRequired,
  role: PropTypes.string.isRequired,
  location: PropTypes.string,
  experience: PropTypes.number,
  isAvailable: PropTypes.bool,
  skills: PropTypes.arrayOf(PropTypes.string),
};

export default ProfileCard;

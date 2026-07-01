import React, { useState } from "react";
import fallbackAvatar from "../Assets/avatar.svg";

function ProfilePhoto({ className = "" }) {
  const [src, setSrc] = useState(`${process.env.PUBLIC_URL}/profile.jpg`);

  return (
    <div className={`profile-photo-frame ${className}`}>
      <img
        src={src}
        alt="Daniel Del Pino"
        className="profile-photo"
        onError={() => setSrc(fallbackAvatar)}
      />
    </div>
  );
}

export default ProfilePhoto;

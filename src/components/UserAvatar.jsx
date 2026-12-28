import { useEffect, useRef, useState } from 'react';
import { Avatar, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import './UserAvatar.css';

// Local asset (public/avatar.svg): the previous hotlinked photo returns
// HTTP 410, which left an empty circle. Initials are the fallback if the
// image ever fails to load.
const DEFAULT_AVATAR = '/avatar.svg';

export default function UserAvatar() {
  const [profileImg, setImg] = useState(DEFAULT_AVATAR);
  const objectUrlRef = useRef(null);

  useEffect(
    () => () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    },
    [],
  );

  function onImageChange(event) {
    const file = event.target.files && event.target.files[0];
    if (file) {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = URL.createObjectURL(file);
      setImg(objectUrlRef.current);
    }
  }
  return (
    <div className="UserAvatarDiv">
      <Avatar
        alt="Jhon Snow"
        src={profileImg || undefined}
        className="UserAvatarImg"
        slotProps={{ img: { onError: () => setImg('') } }}
      >
        JS
      </Avatar>
      <div>
        <label htmlFor="icon-button-file" className="editIconDiv">
          <input
            accept="image/*"
            className="inputUpload"
            onChange={onImageChange}
            id="icon-button-file"
            type="file"
          />
          <IconButton aria-label="upload picture" className="iconButton" component="span">
            <EditIcon style={{ color: 'white' }} />
          </IconButton>
        </label>
      </div>
    </div>
  );
}

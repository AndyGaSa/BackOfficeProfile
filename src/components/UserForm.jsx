import { useState } from 'react';
import {
  FormHelperText,
  TextField,
  TextareaAutosize,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Button,
} from '@mui/material';

import './UserForm.css';

const USERNAME_MAX = 12;
const EMAIL_MAX = 24;

function usernameError(value) {
  if (value.trim().length < 1) return "Username can't be empty";
  if (value.length > USERNAME_MAX) return `Can't be longer than ${USERNAME_MAX} characters`;
  return '';
}

function emailError(value) {
  if (value.trim().length < 1) return "Email can't be empty";
  if (value.length > EMAIL_MAX) return `Can't be longer than ${EMAIL_MAX} characters`;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'Email not valid';
  return '';
}

export default function UserForm() {
  const [userTitle, setUserTitle] = useState('');
  const [legend, setLegend] = useState('');
  const [mailTitle, setMailTitle] = useState('');
  const [mailLegend, setMailLegend] = useState('');
  const [radioValue, setRadioValue] = useState('');
  const [radioErrorText, setRadioErrorText] = useState('');
  const [bio, setBio] = useState('');
  const [saved, setSaved] = useState(false);

  // Validate with the NEW value from the event, never with the previous
  // state: the old handlers read the stale state, so an error stayed red
  // one keystroke after the field had already been corrected.
  // While typing we only (re)validate a field that already shows an error
  // or that just exceeded its length limit, so no new red errors appear
  // before the user tries to save.
  function handleUsernameChange(event) {
    const { value } = event.target;
    setUserTitle(value);
    setSaved(false);
    if (legend || value.length > USERNAME_MAX) setLegend(usernameError(value));
  }

  function handleEmailChange(event) {
    const { value } = event.target;
    setMailTitle(value);
    setSaved(false);
    if (mailLegend || value.length > EMAIL_MAX) setMailLegend(emailError(value));
  }

  function handleRadioChange(event) {
    setRadioValue(event.target.value);
    setRadioErrorText('');
    setSaved(false);
  }

  function handleSave(event) {
    event.preventDefault();
    const userErr = usernameError(userTitle);
    const mailErr = emailError(mailTitle);
    const radioErr = radioValue.length < 1 ? 'Gender is required' : '';
    setLegend(userErr);
    setMailLegend(mailErr);
    setRadioErrorText(radioErr);
    setSaved(!userErr && !mailErr && !radioErr);
  }

  return (
    <form className="UserForm" data-testid="userForm" onSubmit={handleSave} noValidate>
      <div className="UserForm__UserMail">
        <TextField
          value={userTitle}
          onChange={handleUsernameChange}
          error={Boolean(legend)}
          label="Username"
          helperText={legend}
          variant="outlined"
        />
        <TextField
          value={mailTitle}
          onChange={handleEmailChange}
          error={Boolean(mailLegend)}
          label="Email"
          helperText={mailLegend}
          variant="outlined"
          type="email"
        />
      </div>
      <FormControl component="fieldset" error={Boolean(radioErrorText)}>
        <FormLabel className="RadioFormLabel" component="legend">
          Gender
        </FormLabel>
        <RadioGroup
          aria-label="gender"
          id="radioButtons"
          name="gender1"
          value={radioValue}
          onChange={handleRadioChange}
        >
          <FormControlLabel value="female" control={<Radio />} label="Female" />
          <FormControlLabel value="male" control={<Radio />} label="Male" />
          <FormHelperText>{radioErrorText}</FormHelperText>
        </RadioGroup>
      </FormControl>
      <div className="BioForm">
        <label htmlFor="bio">Bio</label>
        <TextareaAutosize
          id="bio"
          aria-label="Bio"
          placeholder="King of The North"
          className="TextArea"
          minRows={3}
          maxRows={8}
          value={bio}
          onChange={(event) => {
            setBio(event.target.value);
            setSaved(false);
          }}
        />
      </div>
      {saved && (
        <p className="SavedMessage" role="status">
          Profile saved
        </p>
      )}
      <Button variant="contained" type="submit" data-testid="saveButton" color="primary">
        SAVE
      </Button>
    </form>
  );
}

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import AccountBoxIcon from '@mui/icons-material/AccountBox';

export default function Header() {
  return (
    <div style={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar variant="dense">
          <IconButton edge="start" sx={{ marginRight: 2 }} color="inherit" aria-label="menu">
            <AccountBoxIcon />
          </IconButton>
          <Typography variant="h6" data-testid="titleNavbar" color="inherit">
            My Profile
          </Typography>
        </Toolbar>
      </AppBar>
    </div>
  );
}

# 📱 Back Office User Profile

This project was created for a technical test. I was asked to make a back office user profile.

You can see a live demo deployed on Firebase on here: [DEMO](https://userprofile-backoffice.web.app/).

## 💻 Technologies I used:


<p> 
  <a href="https://www.w3schools.com/css/" target="_blank"> 
    <img src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdn1.iconfinder.com%2Fdata%2Ficons%2Flogotypes%2F32%2Fbadge-css-3-512.png&f=1&nofb=1" alt="css3" width="40" height="40"/>
  </a> 
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank"> 
    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="javascript" width="40" height="40"/> 
  </a> 
  <a href="https://reactjs.org/" target="_blank"> 
    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original-wordmark.svg" alt="react" width="40" height="40"/> 
  </a> 
  <a href="https://jestjs.io" target="_blank"> 
    <img src="https://www.vectorlogo.zone/logos/jestjsio/jestjsio-icon.svg" alt="jest" width="40" height="40"/> 
  </a> 
  <a href="https://testing-library.com/" target="_blank">
    <img src="https://testing-library.com/img/octopus-128x128.png" alt="figma" width="40" height="40" /> 
  </a>
  <a href="https://redux.js.org" target="_blank"> 
    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/redux/redux-original.svg" alt="redux" width="40" height="40"/> 
  </a> 
  <a href="https://github.com/" target="_blank">
    <img src="https://raw.githubusercontent.com/rahulbanerjee26/githubAboutMeGenerator/main/icons/github.svg" width="40" height="40">
  </a>
  <a href="https://git-scm.com/" target="_blank">
    <img src="https://raw.githubusercontent.com/rahulbanerjee26/githubAboutMeGenerator/main/icons/git.svg" width="40" height="40">
  </a>
  <a href="https://firebase.google.com/" target="_blank"> 
    <img src="https://www.vectorlogo.zone/logos/firebase/firebase-icon.svg" alt="firebase" width="40" height="40"/> 
   </a>
  <a href="https://material-ui.com/" target="_blank"> 
    <img src="https://material-ui.com/static/logo_raw.svg" alt="materialUI" width="40" height="40"/> 
   </a>
   <a href="https://www.sonarqube.org/" target="_blank"> 
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO0yEhvvnlyrgcg3uHSsRBhehjzhs-WXGte9NyDRM0LsscmgtxHIT4vHU9B8hemUmhSrc&usqp=CAU" alt="sonarqube" width="40" height="40"/> 
   </a>
   <a href="https://eslint.org/" target="_blank"> 
    <img src="https://d33wubrfki0l68.cloudfront.net/204482ca413433c80cd14fe369e2181dd97a2a40/092e2/assets/img/logo.svg" alt="eslint" width="40" height="40"/> 
   </a>
</p>

#### The required objectives where:
- A single page web for a user profile with two sections. ✅
- In the first section the user can update her main information (email,gender,bio,name). ✅
- At the second card the user will see a Google map with a marker with the current position. ✅

#### The possible add-ons where:
- The user should have the possibilty to edit her photo. ✅
- The form should be validated, username and email are required and the email should be a valid email showing error when this conditions fail. ✅
-The map should change her current location and the marker location to the actual one that the user haves when he clicks the get location button. ✅

## Available Scripts

In the project directory, you can run:

### `bun install`, then `bun run start` (or `bun run dev`)

Runs the app in development mode with Vite.\
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### `bun run test`

Runs the Bun test suite (`bun test`) once, with coverage.

### `bun run build`

Builds the app for production to the `build` folder (the folder Firebase
Hosting serves, see `firebase.json`).

### `bun run preview`

Also: `bun run lint` (ESLint), `bun run fmt` / `bun run fmt:check` (oxfmt), `bun run check` (lint + tests).

Serves the production build locally to smoke-test it.

### Environment variables

Copy `.env.example` to `.env` and set `VITE_GOOGLE_MAPS_KEY` to a Google
Maps JavaScript API key. The legacy `REACT_APP_GOOGLE_MAPS_KEY` name is
also accepted.

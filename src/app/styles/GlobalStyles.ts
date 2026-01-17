import { createGlobalStyle } from "styled-components";
const GlobalStyles = createGlobalStyle

`

* {
    margin: 0;
    padding: 0;
    box-sixing: border-box;
}

body {
    height: 100vh;
    overflow: hidden;
    padding: 20px;
}

html, body, #__next {
    height: 100%
}

a {
    text-decoration: none;
}

button {
    cursor: pointer;
}

`;

export default GlobalStyles
import styled from "styled-components"
import * as styleVars from "../variable"

export const MenuOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 199;
  background: rgb(0 0 0 / 0.35);
`

const NAV_TOP = "34px"
const HANG_EASE = "cubic-bezier(0.33, 1, 0.68, 1)"

export const Hangers = styled.div`
  position: fixed;
  top: 0;
  left: 40px;
  right: 40px;
  max-width: 2550px;
  margin: 0 auto;
  height: ${NAV_TOP};
  z-index: 200;
  pointer-events: none;

  span {
    position: absolute;
    top: 0;
    width: 4px;
    height: 100%;
    background: #000;
    transform-origin: top;
    transform: scaleY(${(props) => (props.$hanging ? 1 : 0)});
    transition: transform 0.45s ${HANG_EASE};
  }

  span:first-child {
    left: 84px;
  }

  span:last-child {
    right: 84px;
  }

  @media only screen and (max-width: ${styleVars.smUp}) {
    left: 20px;
    right: 20px;
  }

  @media only screen and (max-width: ${styleVars.xsUp}) {
    span:first-child {
      left: 40px;
    }

    span:last-child {
      right: 40px;
    }
  }
`

export const Container = styled.nav`
  z-index: 200;
  height: 7.2rem;
  max-width: 2550px;
  border-radius: 24px;
  padding: 0 2.4rem;
  --nav-bg: ${(props) =>
    props.$amber ? styleVars.m14GlowAmber300 : styleVars.m14Navy1000};
  --nav-fg: ${(props) =>
    props.$amber ? styleVars.m14Navy1000 : styleVars.m14GlowAmber300};
  --nav-fg-hover: ${(props) =>
    props.$amber ? styleVars.m14Grey900 : styleVars.m14GlowAmber200};
  background-color: var(--nav-bg);
  box-shadow: inset 0 0 0 4px
    ${(props) => (props.$hanging ? "#000" : "rgb(0 0 0 / 0)")};
  transition:
    background-color 0.3s ease-in-out,
    box-shadow 0.45s ${HANG_EASE};
  position: fixed;
  top: ${NAV_TOP};
  left: 40px;
  right: 40px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .Nav__left_group {
    display: flex;
  }

  .Nav__mchacks_logo {
    margin-right: 2.4rem;
  }

  .Nav__links {
    display: flex;
    align-items: center;
    gap: 4rem;
  }

  .Nav__hamburger_menu {
    font-size: 2.4rem;
    color: var(--nav-fg);
    stroke: var(--nav-bg);
    stroke-width: 30px;
    transition:
      color 0.3s ease-in-out,
      stroke 0.3s ease-in-out;
  }

  .Nav__hamburger_menu_button {
    display: none;
    border: 0;
    padding: 0;
    background: transparent;
    color: var(--nav-fg);
    cursor: pointer;
  }

  .Nav__mlh_banner {
    position: fixed;
    top: 0;
    right: 25px;
    width: 90px;
    transition: opacity 0.15s ease-in-out;
    opacity: ${(props) => (props.$scrolled ? "0" : "1")};
    pointer-events: ${(props) => (props.$scrolled ? "none" : "")};
    z-index: 1000;

    img {
      filter: drop-shadow(2px 4px 2px rgb(0 0 0 / 0.15));
      width: 10rem;
    }
  }

  .Nav__socials {
    margin-right: ${(props) => (props.$scrolled ? "0" : "65px")};
    transition: margin-right 0.25s ease-in-out;
  }

  @media only screen and (max-width: ${styleVars.smUp}) {
    right: 20px;
    left: 20px;
  }

  @media only screen and (max-width: 1150px) {
    height: auto;
    max-height: ${(props) =>
      props.$menuOpen ? "calc(100vh - 34px)" : "7.2rem"};
    padding-bottom: ${(props) => (props.$menuOpen ? "13.5rem" : "0")};
    overflow: hidden;
    transition:
      background-color 0.3s ease-in-out,
      box-shadow 0.45s ${HANG_EASE},
      max-height 350ms ease-in-out,
      padding-bottom 350ms ease-in-out;
    align-items: flex-start;
    justify-content: start;
    flex-direction: column;

    .Nav__hamburger_menu_button {
      display: block;
      position: absolute;
      top: 2rem;
      right: 2.4rem;
    }

    .Nav__left_group {
      flex-direction: column;
      align-items: flex-start;
      width: 100%;
    }

    .Nav__mchacks_logo {
      display: flex;
      align-items: center;
      height: 7.2rem;
      margin-right: 0;
    }

    .Nav__links {
      display: flex;
      flex-direction: column;
      width: 100%;
      align-items: center;
      gap: 2.4rem;
      margin-top: ${(props) => (props.$menuOpen ? "8rem" : "0")};
      max-height: ${(props) => (props.$menuOpen ? "30rem" : "0")};
      opacity: ${(props) => (props.$menuOpen ? "1" : "0")};
      overflow: hidden;
      pointer-events: ${(props) => (props.$menuOpen ? "auto" : "none")};
      transition:
        max-height 350ms ease-in-out,
        margin-top 350ms ease-in-out,
        opacity 200ms ease-in-out;
    }

    .Nav__socials {
      display: flex;
      justify-content: center;
      width: 100%;
      margin-right: 0;
      margin-top: ${(props) => (props.$menuOpen ? "4rem" : "0")};
      max-height: ${(props) => (props.$menuOpen ? "10rem" : "0")};
      opacity: ${(props) => (props.$menuOpen ? "1" : "0")};
      overflow: hidden;
      pointer-events: ${(props) => (props.$menuOpen ? "auto" : "none")};
      transition:
        max-height 350ms ease-in-out,
        margin-top 350ms ease-in-out,
        opacity 200ms ease-in-out;
    }

    /* Wrap onto a second row on narrow phones instead of being clipped. */
    .Nav__socials > div {
      flex-wrap: wrap;
      justify-content: center;
      row-gap: 1.6rem;
    }

    .Nav__mlh_banner {
      display: none;
    }
  }
`

export default Container

import styled from "styled-components"
import * as styleVars from "../variable"

export const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 2.4rem;

  .icon {
    color: var(--nav-fg, ${styleVars.m14GlowAmber300});
    transition: color 0.3s ease-in-out;

    &.active,
    &:focus,
    &:hover,
    &:active {
      color: var(--nav-fg-hover, ${styleVars.m14GlowAmber200});
    }
  }
`

export default Container

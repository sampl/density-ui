import { createContext } from "react";
import "./choiceCard.css";

export const CheckboxCardContext = createContext(false);

export const choiceCardAttributes = {
  "data-dn-choice-card": "",
  "data-dn-border": "border",
  "data-dn-radius": "sm",
  "data-dn-shadow": "2xs",
} as const;

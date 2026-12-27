import { asSample, type Sample } from "./sample";

export type CrewMember = Sample & {
  /** The member's GitHub handle; also the key, so it must be unique. */
  handle: string;
  /** The name shown on the site, which the member chose. */
  name: string;
  role: string;
  bio: string;
  focus: string[];
};

/**
 * The core crew RadCrew chose to list. Other engineers join this list
 * only once they agree to be named and approve their details.
 */
export const crew: CrewMember[] = asSample<CrewMember>(
  "Profile drafted from what RadCrew shared and the member's public GitHub; the member confirms the wording before launch.",
  [
    {
      handle: "heyradcode",
      name: "Rad Code",
      role: "Founder and CEO",
      bio: "Founded RadCrew and sets the course for the projects the crew takes on, from AI products to cloud platforms.",
      focus: ["AI products", "Cloud platforms", "Web3"],
    },
    {
      handle: "javsper",
      name: "javsper",
      role: "Backend engineer",
      bio: "Builds Java and Spring Boot backends, from microservices on Kubernetes to a trading stack connected to Interactive Brokers.",
      focus: ["Java and Spring Boot", "Microservices", "Trading systems"],
    },
    {
      handle: "mobuild4u",
      name: "mobuild4u",
      role: "Mobile engineer",
      bio: "Builds mobile experiences that feel effortless, in React Native and Flutter, including a game live on Google Play, plus wallets and Solidity on the Web3 side.",
      focus: ["React Native", "Flutter", "Wallets and Solidity"],
    },
  ],
);

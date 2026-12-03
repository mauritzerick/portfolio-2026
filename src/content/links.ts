export type SocialLinks = {
  github: string;
  linkedin: string;
};

/** Empty strings stay empty. The UI should show a dashed "soon" chip, never a fake URL. */
export const links: SocialLinks = {
  github: "",
  linkedin: "",
};

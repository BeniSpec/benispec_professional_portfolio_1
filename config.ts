/**
 * Site settings: change your personal details here, in one place.
 * Everything on the page that uses a link, an email or a name reads from this file.
 */
export const SITE = {
  name: "Benat Siraj Ahmed",
  shortName: "Benat",
  location: "Alor Setar, Kedah, Malaysia",

  email: "benatsiraj83@gmail.com",
  github: "https://github.com/BeniSpec",

  // CHECK: open LinkedIn → "View profile" → copy the address bar, and paste it here.
  linkedin: "https://www.linkedin.com/in/benat-siraj-ahmed-b1084a380/",

  /**
   * Resumes live on Google Drive with access set to "Restricted",
   * so visitors request access and you approve each request.
   */
  resumes: {
    software: "https://drive.google.com/file/d/1VznxZFDnWXn2XXUstEVJaKOb5q8f1N57/view?usp=sharing",
    data: "https://drive.google.com/file/d/1UC0E_ukHODAG7LUULBAzKKzC_6yU6TJ5/view?usp=sharing",
  },

  /**
   * GoatCounter (privacy-friendly analytics, no cookies).
   * Put the site code you chose at goatcounter.com (for example "benspec"),
   * or leave it as "" to switch analytics off.
   */
  goatcounterCode: "benspec",
} as const;

/** The rotating lines in the hero's typing effect. */
export const ROLES: readonly string[] = [
  "Computer Science Student",
  "Data Analytics & Data Science",
  "Data-Driven Mobile App Developer",
  "Explainable-AI Builder",
];

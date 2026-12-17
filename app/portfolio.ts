export const profile = {
  name: "Krishnna Devkota",
  roles: ["Content Creator", "Visual Storyteller", "Creative Mind"],
  intro: "Turning ideas into engaging visual stories for brands and people.",
  portrait: "/portrait.webp",
  about: "/about.webp",
  bio: "I’m Krishnna, a content creator with 2+ years of experience telling stories for social media. I’ve worked with over 20 companies, creating everything from quick product reels to longer brand stories. My favorite part is finding the little detail that makes someone stop scrolling.",
  stats: [["2+", "Years of experience"], ["20+", "Brand collaborations"], ["Multiple", "Creative projects"]],
  email: "krishnnadevkota4@gmail.com",
  links: [
    ["TikTok", "https://www.tiktok.com/@krishdeeves"],
    ["Portfolio", "https://www.krishdeeves.me/"],
  ],
};

export type Project = {
  title: string;
  category: string;
  brand: string;
  description: string;
  thumbnail: string;
  video: string;
  original?: string;
};

// Use a local MP4 for playback. The original post URL is optional.
export const projects: Project[] = [
  {
    title: "Exploring Nepal", brand: "Transport Hire Nepal", category: "Travel",
    description: "A guide for travelers planning a trip from India to Nepal.",
    thumbnail: "/transport.webp", video: "/transport.mp4",
    original: "https://www.tiktok.com/@transporthirenepal/video/7610690336406375687",
  },
  {
    title: "Rara Lake", brand: "Diyalo Holidays", category: "Travel",
    description: "A New Year promotion for a six-day trip to Rara Lake.",
    thumbnail: "/rara.webp", video: "/rara.mp4",
    original: "https://www.tiktok.com/@diyalo.holidays/video/7626017101035293972",
  },
  {
    title: "Home for Tihar", brand: "YatraTickets", category: "Travel",
    description: "A festive reel about making the journey home affordable for Tihar.",
    thumbnail: "/tihar.webp", video: "/tihar.mp4",
    original: "https://www.instagram.com/reel/DfV79-YCUuK/",
  },
  {
    title: "Study Abroad", brand: "Clover Education", category: "Education",
    description: "Study options in Australia, the US, Canada and the UK.",
    thumbnail: "/clover.webp", video: "/clover.mp4",
    original: "https://www.tiktok.com/@clover.education/video/7571319625300954376",
  },
  {
    title: "Digital Services", brand: "Zervees Tech", category: "Technology",
    description: "An introduction to custom software, web and mobile development at Zervees.",
    thumbnail: "/zervees.webp", video: "/zervees.mp4",
    original: "https://www.tiktok.com/@zervees.tech/video/7657206420391218449",
  },
  {
    title: "Char Dham Yatra", brand: "Brothers Holidays Adventure", category: "Travel",
    description: "A tour announcement for the Char Dham pilgrimage.",
    thumbnail: "/char-dham.webp", video: "/char-dham.mp4",
    original: "https://www.tiktok.com/@brothersholidays/video/7660137679878655253",
  },
  {
    title: "Pathibhara Devi", brand: "Diyalo Holidays", category: "Travel",
    description: "A pilgrimage to Pathibhara Devi Temple in eastern Nepal.",
    thumbnail: "/pathibhara.webp", video: "/pathibhara.mp4",
    original: "https://www.tiktok.com/@diyalo.holidays/video/7606975294607494420",
  },
  {
    title: "Websites & Software", brand: "Zervees Tech", category: "Technology",
    description: "A short Instagram reel showcasing how Zervees Tech builds websites and software for businesses.",
    thumbnail: "/zervees-reel.webp", video: "/zervees-reel.mp4",
    original: "https://www.instagram.com/reel/DanRYy2lLP6/",
  },
];

import dogPortrait from "./apps/home-automation/assets/dog.webp?url";

// Fixed photo sources keep fictional people consistent between thumbnails and profiles.
// cspell:ignore Aiony Haust Koletić wocintechchat Soroush Sedghi Shali Okon Jurica Sixt Starnes Sanfilippo Morshedlou Luginsland Borojevic Joecalih Zoran Willian Souza Spoelma Palmari Balentine Annika
export type ExamplePortrait = {
  src: string;
  profileSrc: string;
  source: string;
  photographer: string;
};

const portraitSources = [
  {
    image: "photo-1589729132389-8f0e0b55b91e",
    source: "https://unsplash.com/photos/4BG2yKyCaWg",
    photographer: "Zoran Borojevic",
  },
  {
    image: "photo-1652471943570-f3590a4e52ed",
    source:
      "https://unsplash.com/photos/a-man-in-a-suit-posing-for-a-picture-bbOOTiq-EPA",
    photographer: "Tony Luginsland",
  },
  {
    image: "photo-1688841146404-a3a6b72b4c6e",
    source:
      "https://unsplash.com/photos/a-woman-with-a-smile-on-her-face-DDU2fSedEY0",
    photographer: "Joseph Okon",
  },
  {
    image: "photo-1629425733761-caae3b5f2e50",
    source: "https://unsplash.com/photos/p5BoBF0XJUA",
    photographer: "Willian Souza",
  },
  {
    image: "photo-1573497019707-1c04de26e58c",
    source:
      "https://unsplash.com/photos/smiling-woman-wearing-black-cardigan-N_HzomQQ6bc",
    photographer: "Christina @ wocintechchat.com",
  },
  {
    image: "photo-1734434570358-21badf4ba1c6",
    source:
      "https://unsplash.com/photos/a-man-in-a-blue-shirt-smiling-for-the-camera-02650si1HxE",
    photographer: "Christoph Sixt",
  },
  {
    image: "photo-1581065178047-8ee15951ede6",
    source:
      "https://unsplash.com/photos/woman-in-black-blazer-smiling-RIt88XBR3G0",
    photographer: "Annika Palmari",
  },
  {
    image: "photo-1651684215020-f7a5b6610f23",
    source:
      "https://unsplash.com/photos/a-man-smiling-for-the-camera-N8lRH2uxih4",
    photographer: "The Connected Narrative",
  },
  {
    image: "photo-1611432579699-484f7990b127",
    source:
      "https://unsplash.com/photos/woman-in-white-scoop-neck-shirt-smiling-WYE2UhXsU1Y",
    photographer: "Alex Starnes",
  },
  {
    image: "photo-1639747279286-c07eecb47a0b",
    source:
      "https://unsplash.com/photos/a-man-with-a-smile-on-his-face-UpiF461EAHU",
    photographer: "Alex Sanfilippo",
  },
  {
    image: "photo-1591067433954-a8cf4e390002",
    source:
      "https://unsplash.com/photos/woman-in-white-shirt-wearing-silver-necklace-zxO73nbbt6o",
    photographer: "Shali Peng",
  },
  {
    image: "photo-1742518424517-ca7890ff9510",
    source:
      "https://unsplash.com/photos/a-young-man-is-posing-for-a-photo--R5I7uB456Q",
    photographer: "Ernest Flowers",
  },
  {
    image: "photo-1595211877493-41a4e5f236b3",
    source: "https://unsplash.com/photos/Ft4p5E9HjTQ",
    photographer: "Ryan Hoffman",
  },
  {
    image: "photo-1573496359142-b8d87734a5a2",
    source: "https://unsplash.com/photos/0Zx1bDv5BNY",
    photographer: "Christina @ wocintechchat.com",
  },
  {
    image: "photo-1573496358961-3c82861ab8f4",
    source: "https://unsplash.com/photos/Zpzf7TLj_gA",
    photographer: "Christina @ wocintechchat.com",
  },
  {
    image: "photo-1701096374092-bb70915fdc5c",
    source: "https://unsplash.com/photos/EV8PPQG6zxY",
    photographer: "Troy Spoelma",
  },
  {
    image: "photo-1655249481446-25d575f1c054",
    source: "https://unsplash.com/photos/ODrd-02Q6JI",
    photographer: "Tony Luginsland",
  },
  {
    image: "photo-1764971591006-b6eb67a8f0cb",
    source: "https://unsplash.com/photos/ij6JGuYzCd4",
    photographer: "Devin Santiago",
  },
  {
    image: "photo-1765005204227-bf58bcdd4449",
    source: "https://unsplash.com/photos/8Cbk_IGBoQU",
    photographer: "Joecalih",
  },
  {
    image: "photo-1745434159123-5b99b94206ca",
    source:
      "https://unsplash.com/photos/a-smiling-woman-poses-for-a-portrait-cdZcNIca4w0",
    photographer: "Brooke Balentine",
  },
] as const;

export const examplePortraits: readonly ExamplePortrait[] = portraitSources.map(
  ({ image, source, photographer }) => ({
    src: `https://images.unsplash.com/${image}?auto=format&fit=crop&crop=faces&w=96&h=96&q=80`,
    profileSrc: `https://images.unsplash.com/${image}?auto=format&fit=crop&crop=faces&w=256&h=256&q=80`,
    source,
    photographer,
  }),
);

export const employeePortraits = examplePortraits;
export const administratorPortrait = examplePortraits[12];

export const examplePetPortrait: ExamplePortrait = {
  src: dogPortrait,
  profileSrc: dogPortrait,
  source: "https://unsplash.com/photos/golden-retriever-x5oPmHmY3kQ",
  photographer: "Victor G",
};

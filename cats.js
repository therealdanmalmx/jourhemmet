const cats = [
  {
    id: 1,
    name: "Kitty",
    age: 2,
    description: "En gosig katt som gillar alla.",
    imageUrl: "/images/cat-1.jpg",
    breed: "Huskatt",
  },
  {
    id: 2,
    name: "Missy",
    age: 5,
    description: "En glad katt som gillar pastej.",
    imageUrl: "/images/cat-2.jpg",
    breed: "Bonkatt",
  },
  {
    id: 3,
    name: "Lara",
    age: 12,
    description: "En gammal katt som bara vill sova.",
    imageUrl: "/images/cat-1.jpg",
    breed: "Bonkatt",
  },
];

cats.map((cat) => console.log(cat));

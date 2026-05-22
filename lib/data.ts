export const companyDetails = {
  name: "Skyline Crest Realty",
  tagline: "Finding Spaces That Feel Like Home.",
  description: "Skyline Crest Realty is a premium real estate consultancy specializing in luxury apartments, villas, commercial properties, and investment opportunities across major Indian cities. The company helps buyers, investors, and families find modern properties with verified documentation and virtual tours.",
  offices: {
    head: "5th Floor, Imperial Business Hub, Baner Road, Pune, Maharashtra – 411045",
    branches: ["Mumbai", "Bangalore", "Goa"],
  },
  contact: {
    mobile: "+91 98XXX XXXXX",
    whatsapp: "+91 98XXX XXXXX",
    email: "demo@skylinecrestdemo.com",
    website: "www.skylinecrestdemo.com",
    social: {
      instagram: "https://instagram.com/skylinecrest",
      facebook: "https://facebook.com/skylinecrest"
    }
  },
  hours: [
    { day: "Monday – Friday", timing: "9:00 AM – 8:00 PM" },
    { day: "Saturday", timing: "10:00 AM – 6:00 PM" },
    { day: "Sunday", timing: "Closed" }
  ],
  team: [
    { name: "Demo Founder Name", role: "Founder", experience: "12 Years Experience", specialty: "Luxury Property Specialist", image: "https://images.openai.com/static-rsc-4/RT21WzvFYniaPRwYmdzpCOEugO95wbFOdjyI0t9u6fXxFm4-7r7c_qCfN1XsnCbXyl-Zay9nBArggDvNV5GgGugkfkixbIu4nJt2epP3GdIW2zKminTpxesExycsO4oKCeUZ3orb69uXyEoaYZfMZPYKz0cICgKXcvJP2eFgAUfWlFBSUPo9hRVWpTxRR6q2?purpose=fullsize"}, // Dummy faces for team
    { name: "Demo Agent Name", role: "Senior Agent", experience: "8 Years Experience", specialty: "Residential Properties Expert", image: "https://images.openai.com/static-rsc-4/RT21WzvFYniaPRwYmdzpCOEugO95wbFOdjyI0t9u6fXxFm4-7r7c_qCfN1XsnCbXyl-Zay9nBArggDvNV5GgGugkfkixbIu4nJt2epP3GdIW2zKminTpxesExycsO4oKCeUZ3orb69uXyEoaYZfMZPYKz0cICgKXcvJP2eFgAUfWlFBSUPo9hRVWpTxRR6q2?purpose=fullsize" },
    { name: "Demo Advisor Name", role: "Investment Advisor", experience: "10 Years Experience", specialty: "Commercial & ROI Consulting", image: "https://images.openai.com/static-rsc-4/RT21WzvFYniaPRwYmdzpCOEugO95wbFOdjyI0t9u6fXxFm4-7r7c_qCfN1XsnCbXyl-Zay9nBArggDvNV5GgGugkfkixbIu4nJt2epP3GdIW2zKminTpxesExycsO4oKCeUZ3orb69uXyEoaYZfMZPYKz0cICgKXcvJP2eFgAUfWlFBSUPo9hRVWpTxRR6q2?purpose=fullsize" }
  ],
  testimonials: [
    { text: "Smooth buying experience and verified properties only.", author: "Demo Client 1", rating: 5 },
    { text: "Their virtual tours saved us so much time.", author: "Demo Client 2", rating: 5 },
    { text: "Professional team with luxury property expertise.", author: "Demo Client 3", rating: 5 }
  ],
  stats: [
    { label: "Properties Sold", value: "35+" },
    { label: "Happy Clients", value: "850+" },
    { label: "Cities", value: "4" },
    { label: "Years Exp", value: "12+" }
  ]
};

export const properties = [
  {
    id: "luxury-sky-villa",
    name: "Luxury Sky Villa",
    location: "Baner, Pune",
    price: "₹2.8 Cr",
    priceRaw: 28000000,
    type: "4BHK Villa",
    area: "4,200 sq.ft",
    bedrooms: 4,
    bathrooms: 5,
    parking: "3 Cars",
    furnishing: "Fully Furnished",
    amenities: [
      "Private Pool", "Home Theater", "Garden Area", 
      "Modular Kitchen", "Smart Home Automation", "Rooftop Deck"
    ],
    description: "A luxury modern villa designed with contemporary architecture, premium interiors, and panoramic hill views.",
    images: [
      "https://images.openai.com/static-rsc-4/RT21WzvFYniaPRwYmdzpCOEugO95wbFOdjyI0t9u6fXxFm4-7r7c_qCfN1XsnCbXyl-Zay9nBArggDvNV5GgGugkfkixbIu4nJt2epP3GdIW2zKminTpxesExycsO4oKCeUZ3orb69uXyEoaYZfMZPYKz0cICgKXcvJP2eFgAUfWlFBSUPo9hRVWpTxRR6q2?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/fX7jEQmOYVWQPZC5-goRnka3rGxjVn2NHQcL2bINnixaN2Hm8vz98soIw4D5RFZy1HSbR8EewcU11PMctEFjb-CUUyHnhtO-8jjDpZfGooFhlaGr-71i2K3qyyOcTLIk7WCGTBS3B9mkDHd2cau8bmzzu5gTOqKNUj3cpuy9r7liBPfa2gNGCZDBFh_tIt5P?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/2jznVogm8nFy9S4r6HtKWOiZsbmlB56nRO_5mtdqnHTHT08QogJd9l8UrHqA6gTYMckBKlW-6oi1udJ1-qTFWa8TlJgU5LGxN3h4jyJhpdQ5sUkl9mLfVsgaEbuUwTmsu8OYH4R-P1FJeUOHiGWnFmgB5UXBjBeGlxdqBv7wYttWRxNFRn975dbvfxtujmRW?purpose=fullsize"
    ]
  },
  {
    id: "urban-heights",
    name: "Urban Heights Residences",
    location: "Wakad, Pune",
    price: "₹98 Lakhs",
    priceRaw: 9800000,
    type: "3BHK Apartment",
    area: "1,650 sq.ft",
    bedrooms: 3,
    bathrooms: 3,
    parking: "2 Cars",
    furnishing: "Unfurnished",
    amenities: [
      "Swimming Pool", "Clubhouse", "Gym", 
      "Children’s Play Area", "Jogging Track"
    ],
    description: "Premium high-rise apartments offering state-of-the-art amenities and excellent connectivity to major IT hubs.",
    images: [
      "https://images.openai.com/static-rsc-4/KWDo45x7EOPbda6y7zcHfxwrsfOXnGHQ33ukKBnGPPwmIuXqKWyCRJwM3VaS3gFYCzA3x-6OJMaPIYFN0i9ff95kjR-UGu3TkLzsPa3bMdYmOmdefdHJ8sR1f4MalfNZBar8G3-JlATiHbBGCjV_kfIoVwmse5bW2FngKyXGENO9mHdrUUiLjuzbsw-AUDh0?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/RmrZHLWkqCneYTlSGr7aJ6DyWHnAYykDi0AWyTQCYJoObh26zQKQjah_g4BHp2XR6FNo_0u2UwME9vlb4Tl0of_90ku9qJCloaSm-Lb33ua4HEpHE7EjSbxH53jq4PMXe88JJyOdS3WyLKQd9LGZ4XFm8gSsApzPp3uzeUjcsZCaGoDuwbUXnqs-pmjv4bYD?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/cgNGHQ8ZaFozjY4aS2bneunuV2ekSv0i1_E-CaTHlMG4CiV8XKbUrQ0euH2vu6q6SLfY_JEu3DaY2LosPXMXkaPb4d6daqas1cQNG54mEjCNl4Kfz2vSluboAmj3AaTk0E8HbRIWIuBu4dLD3SoFx7sbFC0e-hq1BaTATG79ybfWJ-VS8KRYc-4uNwRWEVZ5?purpose=fullsize"
    ]
  },
  {
    id: "ocean-breeze",
    name: "Ocean Breeze Apartment",
    location: "North Goa",
    price: "₹1.6 Cr",
    priceRaw: 16000000,
    type: "Sea View Apartment",
    area: "1,900 sq.ft",
    bedrooms: 2,
    bathrooms: 2,
    parking: "1 Car",
    furnishing: "Fully Furnished",
    amenities: [
      "Sea Facing Balcony", "Infinity Pool", "Beach Access", "Co-working Lounge"
    ],
    description: "An exotic seaside retreat perfect for vacationers and investors looking for luxury coastal living.",
    images: [
      "https://images.openai.com/static-rsc-4/Ojv9T0f17oGtHzxvTu19RmFb5HxFqGKRrkXps1Ry50K3QrfH_oDaaV_naSaP4pey9gC33ea0SEUwQUqr_IVgLxDwGp9M0fqOpCCgAEsm2gJ-A83BMlWsM_TIvZjZrvKo6suTZEbOygPsKLXO343NLji0LGZel7PLuonS1fccVIzppW6e_zbjoWCJFonY0-BP?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/e0CCm-J-JS84wH-As_U5hbd70nalzUdb0Adn3_fOVbu6DakMEmu5FpCK-pf5rO1zgmTRvSmPEOh2Ie1rNOuCEig6QbIX4I-iaqABGXKrZyac38lYRp8LvCFp6cIq0_Fnq_VjPcXDdgLqsU6rimcqemlImDVXYB8COHLcwK8hvaNCmACVSa1jlhd0V2JNdbdD?purpose=fullsize"
    ]
  },
  {
    id: "business-square",
    name: "Business Square Commercial Hub",
    location: "Hinjewadi IT Park, Pune",
    price: "₹1.2 Cr",
    priceRaw: 12000000,
    type: "Commercial Office",
    area: "1,250 sq.ft",
    bedrooms: 0,
    bathrooms: 1,
    parking: "Ample",
    furnishing: "Semi-furnished",
    amenities: [
      "Smart Office Spaces", "Conference Rooms", "Cafeteria", "High-Speed Internet"
    ],
    description: "Strategic commercial spaces designed to maximize productivity and offer impressive return on investment in the booming IT corridor.",
    images: [
      "https://images.openai.com/static-rsc-4/9E2gFagDJevr-c7AqxBPHnBPkvYjf5T3SllC9Z9AtZfgxPb_KISRlYp8k0HegwMqb1aVZlaiqtgkuK08U6F1tH-Ib3QPA0_qjKdWjbbcpw37SyneI7Pp7GAhUJyCYC24bbTbQNWENAoRLSbcsAEEt2c9Enq3cFoONTrDINd0t764zIa1o23MnC5FHrccEkY7?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/5tBlPM-yxc-IuNCQu20PhBVsrPxuKIRz9C959EsawzLqshDi0n2iC0KT8kVnslo4_gffqErj_SVbs8zGcrhKWa7DeKGW0mtyvv3cOsIlgiwA9JgmT-g3_RcHMn0yP1NmoJxWQIF5Zky6gOx4kzwPOz-R88nVwuVi3IfY9sk864g6G0YyZZLyTerBjV35Yrts?purpose=fullsize"
    ]
  }
];

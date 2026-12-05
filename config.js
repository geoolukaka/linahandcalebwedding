// EDIT THIS FILE ONLY — everything on the site reads from here.
window.WEDDING = {
  bride: "Linah", groom: "Caleb",            // bride is shown first
  brideFull: "Linah Nyongesa", groomFull: "Caleb Wafula Braham",
  dateISO: "2027-02-06T00:00:00+03:00",
  dateText: "Saturday, 6 February 2027",
  place: "Bungoma, Kenya",
  // Leave venue/time empty until confirmed -> shows "To be confirmed".
  // MAP PIN: once the venue is known, set `place` to its name + town
  //   (e.g. "ACK St. Peter's Cathedral, Bungoma") or exact coordinates ("0.5635,34.5606").
  //   That turns on the pin + "Get Directions" buttons and moves the map to the venue.
  //   `map` is optional: paste a Google Maps share link to use that exact pin instead.
  ceremony:  { venue: "", time: "", place: "", map: "" },
  reception: { venue: "", time: "", place: "", map: "" },
  // OUR STORY GALLERY (placeholders). To use a real photo: put the file in /images and set src to e.g. "images/story-1.jpg".
  // Keep `alt` descriptive (it is read aloud for visually-impaired guests). Add/remove entries freely.
  gallery: [
    { src:"", alt:"Placeholder: Linah and Caleb on the day they first met", date:"The beginning", title:"How we met", caption:"Tell the story of the first hello here." },
    { src:"", alt:"Placeholder: the couple laughing together on an early outing", date:"Getting to know you", title:"Our first date", caption:"A short memory from the early days." },
    { src:"", alt:"Placeholder: Linah and Caleb together with family and friends", date:"Growing together", title:"Friends & family", caption:"The people who cheered us on." },
    { src:"", alt:"Placeholder: a favourite travel or adventure moment of the couple", date:"Making memories", title:"Adventures together", caption:"A favourite place or moment we shared." },
    { src:"", alt:"Placeholder: the moment Caleb asked Linah to marry him", date:"The question", title:"The proposal", caption:"The moment everything changed." },
    { src:"", alt:"Placeholder: engagement photo of Linah and Caleb in matching blue outfits", date:"Forever begins", title:"Saying yes", caption:"Now we celebrate with you, 6 February 2027." }
  ],
  // WEDDING PHOTOS: paste the shared Google Photos album link here (e.g. "https://photos.app.goo.gl/...").
  // Empty = the Photos section stays hidden. Set it after the wedding and redeploy.
  photos: "",
  // RSVP via WhatsApp (country code, no + or spaces)
  whatsapp: "254711613748"
};

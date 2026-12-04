// PERSONALISE THIS WEBSITE: edit the names and letter below.
const girlfriendName = "My Love"; // Replace with her name, e.g. "Ananya"

const birthdayLetter = `❤️ Happy Birthday! ❤️

I wish I could put into words how much happiness you bring into my life. Sometimes, I wonder how one person can mean so much to another. You make my ordinary days brighter just by being yourself. Your smile brings me happiness, your presence gives me peace, and your love makes my world a much more beautiful place. ❤️

On this special day, I wish you nothing but the best. May this new year of your life be filled with endless smiles, beautiful opportunities, good health, success, and all the little things your heart has been wishing for. May every dream you've been working towards slowly turn into reality. ✨🌸

And one thing I wish for you with all my heart is that you get your dream job as soon as possible. I know how much you wish for it, how much you dream about it, and how much effort you are putting into making it happen. I genuinely believe that your day is coming, and very soon you'll be celebrating that achievement with the biggest smile on your face. I can't wait to see you achieve everything you've ever dreamed of. You deserve it all, my love! 🥰💼💖

And sweetheart, remember this: Our happiest days are still waiting for us! ❤️

There are so many beautiful moments yet to be lived, so many places to visit, so many memories to create, and so many dreams to fulfil together. Maybe today we are separated by distance, but I believe that one day we'll look back at these waiting days and smile at how far we've come. Until then, let's hold on to our love, our dreams, and our little promises. 

And there's one thing my heart has been waiting for more than anything else... I've been waiting so long to see you, even just once...! 🥺

You have no idea how much I wish I could be beside you today, look into your eyes, hold your hands, see that beautiful smile, and wish you a happy birthday in person. I don't need a grand celebration or anything special. Just one moment with you, a small cake cutting, one hug, and one chance to see you smiling in front of me would mean the world. I hope the day comes soon when I won't have to express all these feelings through words and messages, because I'll finally be there beside you. ❤️

Thank you for being you. Thank you for bringing so much happiness into my life. Never stop smiling, never stop believing in yourself, and never give up on your dreams. No matter how difficult some days may be, always remember that someone is cheering for you, believing in you, praying for your success, and wishing nothing but the very best for you.

Today is all about YOU, my sweetheart! Enjoy every second of it, smile as much as you can, and make beautiful memories. You deserve all the happiness, affection, and love in this entire world. 🌹🎂

once again Happy Birthday  Bangaru! 😘🧿

May this be the beginning of your most beautiful chapter yet.

I love you, I believe in you, and I am always waiting for the beautiful days that are yet to come for us. ❤️

Forever yours, with all my love. 💋`;




// Reveal sections as the visitor scrolls.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Typewriter effect for the letter.
const letter = document.getElementById('typed-letter');
let letterStarted = false;
const letterObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !letterStarted) {
    letterStarted = true;
    let i = 0;
    const timer = setInterval(() => {
      letter.textContent += birthdayLetter.charAt(i);
      i++;
      if (i >= birthdayLetter.length) clearInterval(timer);
    }, 24);
    letterObserver.disconnect();
  }
}, { threshold: 0.35 });
letterObserver.observe(letter);

// Floating hearts in the background.
const hearts = document.getElementById('hearts');
function makeHeart() {
  const heart = document.createElement('span');
  heart.className = 'particle';
  heart.textContent = Math.random() > 0.5 ? '♥' : '♡';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (10 + Math.random() * 18) + 'px';
  const duration = 9 + Math.random() * 9;
  heart.style.animationDuration = duration + 's';
  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}
setInterval(makeHeart, 850);

// Surprise button: burst of hearts.
document.getElementById('wish-button').addEventListener('click', () => {
  for (let i = 0; i < 35; i++) setTimeout(makeHeart, i * 45);
  document.getElementById('finale').scrollIntoView({ behavior: 'smooth' });
});

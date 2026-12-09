
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. HTML ELEMENTS
    // ==========================================

    const firstScene = document.getElementById("firstScene");
    const secondScene = document.getElementById("secondScene");
    const thirdScene = document.getElementById("thirdScene");
    const fourthScene = document.getElementById("fourthScene");
    const fifthScene = document.getElementById("fifthScene");
    const sixthScene = document.getElementById("sixthScene");
    const finalScene = document.getElementById("finalScene");

    const startButton = document.getElementById("startButton");
    const nextButton = document.getElementById("nextButton");

    const giftBox = document.getElementById("giftBox");
    const giftMessage = document.getElementById("giftMessage");
    const giftNext = document.getElementById("giftNext");

    const wishButton = document.getElementById("wishButton");
    const wishMessage = document.getElementById("wishMessage");
    const letterNext = document.getElementById("letterNext");

    const letterText = document.getElementById("letterText");
    const letterSignature = document.getElementById("letterSignature");
    const loveNext = document.getElementById("loveNext");

    const finalNext = document.getElementById("finalNext");
    const restartButton = document.getElementById("restartButton");

    const boieGift = document.getElementById("boieGift");

    // Music elements
    const backgroundMusic = document.getElementById("backgroundMusic");
    const musicToggle = document.getElementById("musicToggle");


    // ==========================================
    // 2. GENERAL SETTINGS
    // ==========================================

    let giftOpened = false;
    let wishMade = false;
    let typingStarted = false;

    function changeScene(currentScene, nextScene) {
        if (!currentScene || !nextScene) return;

        currentScene.hidden = true;
        nextScene.hidden = false;

        nextScene.classList.remove("scene-enter");

        void nextScene.offsetWidth;

        nextScene.classList.add("scene-enter");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    // ==========================================
    // 3. CUTE SOUND EFFECTS
    // ==========================================

    let soundContext;

    function playCuteSound(type) {
        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContext) return;

        if (!soundContext) {
            soundContext = new AudioContext();
        }

        if (soundContext.state === "suspended") {
            soundContext.resume();
        }

        const sounds = {
            gift: [659, 784, 1047],
            wish: [784, 988, 1175],
            final: [523, 659, 784, 1047]
        };

        const notes = sounds[type] || sounds.gift;

        notes.forEach((frequency, index) => {
            const oscillator = soundContext.createOscillator();
            const gain = soundContext.createGain();

            const startTime =
                soundContext.currentTime + index * 0.13;

            oscillator.type = "sine";

            oscillator.frequency.setValueAtTime(
                frequency,
                startTime
            );

            gain.gain.setValueAtTime(0, startTime);

            gain.gain.linearRampToValueAtTime(
                0.12,
                startTime + 0.03
            );

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                startTime + 0.45
            );

            oscillator.connect(gain);
            gain.connect(soundContext.destination);

            oscillator.start(startTime);
            oscillator.stop(startTime + 0.46);
        });
    }


    // ==========================================
    // 4. BACKGROUND MUSIC
    // ==========================================

    if (backgroundMusic && musicToggle) {
        backgroundMusic.volume = 0.25;

        startButton.addEventListener("click", () => {
            backgroundMusic.play().catch(error => {
                console.log(
                    "Music playback was not available:",
                    error
                );
            });

            musicToggle.textContent = "♫ Music: ON";
        });

        musicToggle.addEventListener("click", () => {
            if (backgroundMusic.paused) {
                backgroundMusic.play().catch(error => {
                    console.log("Could not play music:", error);
                });

                musicToggle.textContent = "♫ Music: ON";
            } else {
                backgroundMusic.pause();
                musicToggle.textContent = "♫ Music: OFF";
            }
        });
    }


    // ==========================================
    // 5. FIRST SCENE
    // ==========================================

    if (startButton) {
        startButton.addEventListener("click", () => {
            changeScene(firstScene, secondScene);
        });
    }


    // ==========================================
    // 6. SECOND SCENE
    // ==========================================

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            changeScene(secondScene, thirdScene);
        });
    }


    // ==========================================
    // 7. THIRD SCENE - OPEN THE GIFT
    // ==========================================

    if (giftBox) {
        giftBox.addEventListener("click", () => {

            if (giftOpened) return;

            giftOpened = true;

            playCuteSound("gift");

            giftBox.classList.add("open");

            if (boieGift) {
                boieGift.classList.remove("walk");
                boieGift.classList.add("jump");
            }

            if (giftMessage) {
                giftMessage.textContent =
                    "Yay! You opened my surprise, Pookie! ♡";
            }

            if (giftNext) {
                giftNext.hidden = false;
            }

            createConfetti(25);
        });
    }

    if (giftNext) {
        giftNext.addEventListener("click", () => {
            changeScene(thirdScene, fourthScene);
        });
    }


    // ==========================================
    // 8. FOURTH SCENE - MAKE A WISH
    // ==========================================

    if (wishButton) {
        wishButton.addEventListener("click", () => {

            if (wishMade) return;

            wishMade = true;

            playCuteSound("wish");

            wishButton.disabled = true;
            wishButton.textContent = "WISH MADE ♡";

            if (wishMessage) {
                wishMessage.textContent =
                    "Boie hopes all your dreams come true! ♡";
            }

            createConfetti(65);

            if (letterNext) {
                letterNext.hidden = false;
            }
        });
    }


    if (letterNext) {
        letterNext.addEventListener("click", () => {
            changeScene(fourthScene, fifthScene);
        });
    }

    // Open the birthday letter
    const letterEnvelope = document.getElementById("letterEnvelope");
    const letterPaper = document.getElementById("letterPaper");
    const envelopeHint = document.getElementById("envelopeHint");

    if (letterEnvelope) {
        letterEnvelope.addEventListener("click", () => {

            if (typingStarted) return;

            typingStarted = true;

            playCuteSound("wish");

            letterEnvelope.classList.add("opened");

            if (envelopeHint) {
                envelopeHint.textContent = "A little message, just for you... ♡";
            }


            setTimeout(() => {

                // Hide the envelope with a smooth animation
                letterEnvelope.classList.add("disappearing");

                if (envelopeHint) {
                    envelopeHint.classList.add("fade-out");
                }

                // Reveal the letter
                setTimeout(() => {

                    letterEnvelope.hidden = true;

                    if (envelopeHint) {
                        envelopeHint.hidden = true;
                    }

                    if (letterPaper) {
                        letterPaper.hidden = false;
                    }

                    typeLetter();

                }, 650);

            }, 900);

        });
    }



    // ==========================================
    // 9. FIFTH SCENE - PERSONAL LOVE LETTER
    // ==========================================


    const loveLetter = `Happy Birthday, Pookie! ♡

Another year older! It's funny how birthdays mean we're losing another year of our lives, but I hope this new chapter brings you more reasons to smile, beautiful memories, and all the happiness you deserve.

Ever since I met you, you've become someone very important to me. And despite everything that happened in the past, you chose to stay. I don't want to keep repeating the same things, but I want you to know that I care about you so much. I believe in you, and I'll always support you in whatever you choose to do.

I know this birthday, Christmas, and New Year will feel different without Boie. I know how much you miss your baby girl, and I also know that sometimes you blame yourself. But please, don't be so hard on yourself. You are not to blame. I like to imagine that she's somewhere over the rainbow, in a little world full of treats, running around happily and watching over you. And if she could wish for anything today, I believe it would be to see you happy again.

I know you're still healing from everything these past few months have brought into your life. I won't pretend that everything is easy or that I have all the right words to make things better. I just want you to know that I'm here, cheering you on and wishing you nothing but good things.

Even with the time and space we've given each other, I want you to know that I genuinely appreciate every little moment we share. Sometimes, just receiving a message from you is enough to brighten my entire day. You probably don't even realize how much a little message from you can make me smile.

I hope you like this little surprise. I know it's not something extraordinary, but I made it with so much care, thinking of you along the way. And maybe someday, when you look back at this little birthday gift, it'll bring a smile to your face all over again.

Never forget that you're already part of my memories, and that meeting you has been something special to me.

I care about you so much, Pookie. I hope life is gentle with you, that your heart finds peace, and that beautiful things come your way.

Happy Birthday, Pookie.
You deserve the very best. Always. ♡`;


    function typeLetter() {
        if (!letterText) return;

        let index = 0;

        letterText.textContent = "";

        if (letterSignature) {
            letterSignature.hidden = true;
        }

        if (loveNext) {
            loveNext.hidden = true;
        }

        const typingInterval = setInterval(() => {

            letterText.textContent += loveLetter.charAt(index);

            index++;

            if (index >= loveLetter.length) {
                clearInterval(typingInterval);

                if (letterSignature) {
                    letterSignature.hidden = false;
                }

                if (loveNext) {
                    loveNext.hidden = false;
                }
            }

        }, 35);
    }


    let boieGoodbyeStarted = false;

    const boieGoodbyeText = document.getElementById("boieGoodbyeText");

    const boieGoodbyeMessage = `I hope I made you smile today, Pookie! ♡

Please take good care of yourself, okay? You deserve all the happiness, love, and beautiful things this world has to offer.

And remember, whenever you need a little company, I'll always be cheering for you.

Now, it's time for me to go...

But don't worry, Pookie. I'll keep seeing you in your dreams. So make sure to save me a little spot there! Hehe. ♡

Sending you lots of puppy hugs!

Love,
Boie 🐾`;

    if (loveNext) {
        loveNext.addEventListener("click", () => {

            changeScene(fifthScene, sixthScene);

            if (!boieGoodbyeStarted) {
                boieGoodbyeStarted = true;
                typeBoieGoodbye();
            }
        });
    }

    function typeBoieGoodbye() {

        if (!boieGoodbyeText) return;

        let index = 0;

        boieGoodbyeText.textContent = "";

        const typing = setInterval(() => {

            boieGoodbyeText.textContent +=
                boieGoodbyeMessage.charAt(index);

            index++;

            if (index >= boieGoodbyeMessage.length) {
                clearInterval(typing);

                if (finalNext) {
                    finalNext.hidden = false;
                }
            }

        }, 35);
    }



    // ==========================================
    // 10. SIXTH SCENE - A LITTLE MOMENT FOR YOU
    // ==========================================

    if (finalNext) {
        finalNext.addEventListener("click", () => {

            playCuteSound("final");

            changeScene(sixthScene, finalScene);
        });
    }


    // ==========================================
    // 11. FINAL SCENE - RESTART
    // ==========================================

    if (restartButton) {
        restartButton.addEventListener("click", () => {
            window.location.reload();
        });
    }


    // ==========================================
    // 12. CONFETTI ANIMATION
    // ==========================================

    function createConfetti(amount = 40) {

        const symbols = ["♡", "✦", "✨", "♥", "★"];

        for (let i = 0; i < amount; i++) {

            const confetti = document.createElement("span");

            confetti.classList.add("confetti");

            confetti.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            confetti.style.left = Math.random() * 100 + "vw";

            confetti.style.animationDuration =
                (Math.random() * 3 + 2) + "s";

            confetti.style.fontSize =
                (Math.random() * 12 + 12) + "px";

            document.body.appendChild(confetti);

            confetti.addEventListener("animationend", () => {
                confetti.remove();
            });
        }
    }

});

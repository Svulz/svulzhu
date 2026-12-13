/* =========================================================
   PORTFOLIO DASHBOARD
   MULTILINGUAL VERSION
========================================================= */


/* =========================================================
   TRANSLATIONS
========================================================= */

const translations = {

    /* =====================================================
       HUNGARIAN
    ===================================================== */

    hu: {

        htmlLang: "hu",

        logo: "Vissza az oldal tetejére",

        nav: {
            home: "Főoldal",
            dashboard: "Dashboard"
        },

        hero: {
            eyebrow: "Weboldal",
            description: "Adattudós      |      Készségek: Python  SQL  Pandas  NumPy  Scikit-learn  Pytorch  Git"
                                       
        },

        status: {
            online: "Online",
            offline: "Offline",
            invisible: "Láthatatlan"
        },

        clock: {
            localTime: "HELYI IDŐ"
        },

        dashboard: {
            eyebrow: "DASHBOARD",
            title: "Aktuális információk"
        },

        accessibility: {
            title: "Akadálymentesítés",
            description:
                "Állítsd be az oldalt a számodra kényelmesebb megjelenítéshez.",

            large: "Nagyobb betűméret",
            largeDescription: "Könnyebben olvasható szöveg",

            xlarge: "Extra nagy betűméret",
            xlargeDescription: "Még nagyobb szöveg",

            contrast: "Magas kontraszt",
            contrastDescription: "Erősebb színek és határok",

            readable: "Olvasható betűtípus",
            readableDescription: "Egyszerűbb betűmegjelenítés",

            links: "Linkek kiemelése",
            linksDescription: "A hivatkozások aláhúzása",

            motion: "Animációk kikapcsolása",
            motionDescription: "Kevesebb mozgó elem",

            targets: "Nagyobb gombok",
            targetsDescription: "Könnyebb érintés és kattintás",

            keyboard: "Billentyűzet mód",
            keyboardDescription: "Jobban látható fókusz",

            reset: "Beállítások visszaállítása"
        },

        weather: {
            label: "IDŐJÁRÁS",
            wind: "💨 Szél",
            humidity: "💧 Páratartalom",
            refresh: "↻ Időjárás frissítése",
            loading: "Időjárási adatok betöltése...",
            unavailable: "Az időjárási adatok nem érhetők el.",
            location: "Helymeghatározás..."
        },

        quick: {
            label: "GYORS INFÓ",
            date: "Mai dátum",
            device: "Eszköz",
            gender: "Nem",
            male: "Férfi",
            mobile: "Mobil",
            tablet: "Tablet",
            desktop: "Asztali",
            watch: "Okosóra"
        },

        contacts: {
            label: "ELÉRHETŐSÉGEK",
            email: "E-mail",
            phone: "Telefonszám",
            facebook: "Közösségi",
            web: "Weboldal",
            location: "Lakhely",
            locationValue: "Szolnok, Magyarország"
        },

        exchange: {
            label: "ÁRFOLYAMOK",
            title: "Devizák",
            loading: "Árfolyamok betöltése...",
            unavailable: "Az árfolyamok nem érhetők el.",
            updated: "Frissítve"
        },

        currency: {
            eur: "Euro",
            usd: "Amerikai dollár",
            gbp: "Angol font",
            chf: "Svájci frank"
        },

       spotify: {
           label: "SPOTIFY",
           title: "Most hallgatom",
           playing: "Jelenleg ezt hallgatom",
           notPlaying: "Jelenleg nem szól zene.",
           unavailable: "A Spotify-adatok most nem érhetők el.",
           loading: "Spotify-adatok betöltése...",
           track: "Dal",
           artist: "Előadó",
           albumCover: "Albumborító",
           artistImage: "Előadó képe",
           artistProfile: "Az előadó bemutatása",
           profileLink: "Előadó megtekintése a Spotify-on"
       },

        snake: {
           label: "MINI JÁTÉK",
           title: "Snake",
           description: "Gyűjtsd össze az almákat, és kerüld el a falakat és a saját farkadat!",
           score: "Pontszám:",
           best: "Rekord:",
           canvasLabel: "Snake játéktábla",
           statusReady: "Nyomd meg az Indítás gombot!",
           statusPlaying: "Játék folyamatban – gyűjtsd az almákat!",
           statusGameOver: "Vége a játéknak! Pontszám: {score}",
           statusWon: "Gratulálok, megtöltötted a pályát!",
           start: "Indítás",
           restart: "Újrakezdés",
           newGame: "Új játék",
           controls: "Snake irányítás",
           up: "Felfelé",
           down: "Lefelé",
           left: "Balra",
           right: "Jobbra",
           instructions: "Irányítás: nyílbillentyűk vagy a fenti gombok. A játék mobilon is használható."
        },

        
        footer: {
            rights: "Minden jog fenntartva."
        },

        weatherCodes: {
            0: "Derült égbolt",
            1: "Túlnyomóan derült",
            2: "Részben felhős",
            3: "Borult",
            45: "Köd",
            48: "Zúzmarás köd",
            51: "Gyenge szitálás",
            53: "Szitálás",
            55: "Erős szitálás",
            61: "Gyenge eső",
            63: "Eső",
            65: "Erős eső",
            71: "Gyenge havazás",
            73: "Havazás",
            75: "Erős havazás",
            80: "Zápor",
            81: "Záporok",
            82: "Erős zápor",
            95: "Zivatar",
            96: "Zivatar jégesővel",
            99: "Erős zivatar"
        }
    },


    /* =====================================================
       ENGLISH
    ===================================================== */

    en: {

        htmlLang: "en",

        logo: "Back to top",

        nav: {
            home: "Home",
            dashboard: "Dashboard"
        },

        hero: {
            eyebrow: "Website",
            description: "Data Scientist      |      Skills: Python  SQL  Pandas  NumPy  Scikit-learn  Pytorch  Git"
        },

        status: {
            online: "Online",
            offline: "Offline",
            invisible: "Invisible"
        },
       
       clock: {
            localTime: "LOCAL TIME"
        },

        dashboard: {
            eyebrow: "DASHBOARD",
            title: "Current information"
        },

        accessibility: {
            title: "Accessibility",
            description:
                "Customize the website for a more comfortable experience.",

            large: "Larger text",
            largeDescription: "Easier-to-read text",

            xlarge: "Extra large text",
            xlargeDescription: "Even larger text",

            contrast: "High contrast",
            contrastDescription: "Stronger colors and borders",

            readable: "Readable font",
            readableDescription: "Simpler font appearance",

            links: "Highlight links",
            linksDescription: "Underline hyperlinks",

            motion: "Reduce animations",
            motionDescription: "Less moving content",

            targets: "Larger buttons",
            targetsDescription: "Easier tapping and clicking",

            keyboard: "Keyboard mode",
            keyboardDescription: "More visible focus",

            reset: "Reset settings"
        },

        weather: {
            label: "WEATHER",
            wind: "💨 Wind",
            humidity: "💧 Humidity",
            refresh: "↻ Refresh weather",
            loading: "Loading weather data...",
            unavailable: "Weather data is unavailable.",
            location: "Finding location..."
        },

        quick: {
            label: "QUICK INFO",
            date: "Today's date",
            device: "Device",
            gender: "Gender",
            male: "Male",
            mobile: "Mobile",
            tablet: "Tablet",
            desktop: "Desktop",
            watch: "Smartwatch"
        },

        contacts: {
            label: "CONTACT",
            email: "E-mail",
            phone: "Phone",
            facebook: "Community",
            web: "Website",
            location: "Location",
            locationValue: "Szolnok, Hungary"
        },

        exchange: {
            label: "EXCHANGE RATES",
            title: "Currencies",
            loading: "Loading exchange rates...",
            unavailable: "Exchange rates are unavailable.",
            updated: "Updated"
        },

        currency: {
            eur: "Euro",
            usd: "US Dollar",
            gbp: "British Pound",
            chf: "Swiss Franc"
        },

       spotify: {
           label: "SPOTIFY",
           title: "Now Playing",
           playing: "Currently listening to",
           notPlaying: "No music is playing right now.",
           unavailable: "Spotify data is currently unavailable.",
           loading: "Loading Spotify data...",
           track: "Track",
           artist: "Artist",
           albumCover: "Album cover",
           artistImage: "Artist image",
           artistProfile: "About the artist",
           profileLink: "View artist on Spotify"
       },


       snake: {
          label: "MINI GAME",
          title: "Snake",
          description: "Collect the apples and avoid the walls and your own tail!",
          score: "Score:",
          best: "Best:",
          canvasLabel: "Snake game board",
          statusReady: "Press the Start button!",
          statusPlaying: "Game in progress – collect the apples!",
          statusGameOver: "Game over! Score: {score}",
          statusWon: "Congratulations, you filled the entire board!",
          start: "Start",
          restart: "Restart",
          newGame: "New game",
          controls: "Snake controls",
          up: "Up",
          down: "Down",
          left: "Left",
          right: "Right",
          instructions: "Controls: use the arrow keys or the buttons above. The game also works on mobile devices."
       },

        footer: {
            rights: "All rights reserved."
        },

        weatherCodes: {
            0: "Clear sky",
            1: "Mainly clear",
            2: "Partly cloudy",
            3: "Overcast",
            45: "Fog",
            48: "Depositing rime fog",
            51: "Light drizzle",
            53: "Drizzle",
            55: "Heavy drizzle",
            61: "Light rain",
            63: "Rain",
            65: "Heavy rain",
            71: "Light snow",
            73: "Snow",
            75: "Heavy snow",
            80: "Rain showers",
            81: "Rain showers",
            82: "Heavy rain showers",
            95: "Thunderstorm",
            96: "Thunderstorm with hail",
            99: "Heavy thunderstorm"
        }
    },

    /* =====================================================
       SWEDISH
    ===================================================== */

    sv: {

        htmlLang: "sv",

        logo: "Tillbaka till toppen",

        nav: {
            home: "Hem",
            dashboard: "Instrumentpanel"
        },

        hero: {
            eyebrow: "Webbplats",
            description: "Dataforskare      |      Färdigheter: Python  SQL  Pandas  NumPy  Scikit-learn  Pytorch  Git"
        },

        status: {
            online: "Online",
            offline: "Offline",
            invisible: "Osynlig"
        },

        clock: {
            localTime: "LOKAL TID"
        },

        dashboard: {
            eyebrow: "INSTRUMENTPANEL",
            title: "Aktuell information"
        },

        accessibility: {
            title: "Tillgänglighet",
            description:
                "Anpassa webbplatsen för en bekvämare användarupplevelse.",

            large: "Större text",
            largeDescription: "Text som är lättare att läsa",

            xlarge: "Extra stor text",
            xlargeDescription: "Ännu större text",

            contrast: "Hög kontrast",
            contrastDescription: "Tydligare färger och kanter",

            readable: "Lättläst typsnitt",
            readableDescription: "Enklare teckensnittsvisning",

            links: "Markera länkar",
            linksDescription: "Understrukna länkar",

            motion: "Stäng av animationer",
            motionDescription: "Färre rörliga element",

            targets: "Större knappar",
            targetsDescription: "Enklare att trycka och klicka",

            keyboard: "Tangentbordsläge",
            keyboardDescription: "Tydligare fokusmarkering",

            reset: "Återställ inställningar"
        },

        weather: {
            label: "VÄDER",
            wind: "💨 Vind",
            humidity: "💧 Luftfuktighet",
            refresh: "↻ Uppdatera vädret",
            loading: "Laddar väderdata...",
            unavailable: "Väderdata är inte tillgängliga.",
            location: "Hämtar plats..."
        },

        quick: {
            label: "SNABBINFO",
            date: "Dagens datum",
            device: "Enhet",
            gender: "Kön",
            male: "Man",
            mobile: "Mobil",
            tablet: "Surfplatta",
            desktop: "Stationär dator",
            watch: "Smartklocka"
        },

        contacts: {
            label: "KONTAKT",
            email: "E-post",
            phone: "Telefonnummer",
            facebook: "Sociala medier",
            web: "Webbplats",
            location: "Bostadsort",
            locationValue: "Szolnok, Ungern"
        },

        exchange: {
            label: "VÄXELKURSER",
            title: "Valutor",
            loading: "Laddar växelkurser...",
            unavailable: "Växelkurser är inte tillgängliga.",
            updated: "Uppdaterad"
        },

        currency: {
            eur: "Euro",
            usd: "Amerikansk dollar",
            gbp: "Brittiskt pund",
            chf: "Schweizisk franc"
        },

       spotify: {
           label: "SPOTIFY",
           title: "Spelas just nu",
           playing: "Lyssnar just nu på",
           notPlaying: "Ingen musik spelas just nu.",
           unavailable: "Spotify-data är inte tillgängliga just nu.",
           loading: "Laddar Spotify-data...",
           track: "Låt",
           artist: "Artist",
           albumCover: "Albumomslag",
           artistImage: "Artistbild",
           artistProfile: "Om artisten",
           profileLink: "Visa artisten på Spotify"
       },

       snake: {
          label: "MINISPEL",
          title: "Snake",
          description: "Samla äpplena och undvik väggarna och din egen svans!",
          score: "Poäng:",
          best: "Rekord:",
          canvasLabel: "Spelplan för Snake",
          statusReady: "Tryck på Start-knappen!",
          statusPlaying: "Spelet pågår – samla äpplena!",
          statusGameOver: "Spelet är slut! Poäng: {score}",
          statusWon: "Grattis, du har fyllt hela spelplanen!",
          start: "Starta",
          restart: "Starta om",
          newGame: "Nytt spel",
          controls: "Styrning av Snake",
          up: "Uppåt",
          down: "Nedåt",
          left: "Vänster",
          right: "Höger",
          instructions: "Styrning: använd piltangenterna eller knapparna ovan. Spelet fungerar även på mobiltelefoner."
       },
       
       footer: {
            rights: "Alla rättigheter förbehållna."
        },

        weatherCodes: {
            0: "Klar himmel",
            1: "Mestadels klart",
            2: "Delvis molnigt",
            3: "Mulet",
            45: "Dimma",
            48: "Rimfrostdis",
            51: "Lätt duggregn",
            53: "Duggregn",
            55: "Kraftigt duggregn",
            61: "Lätt regn",
            63: "Regn",
            65: "Kraftigt regn",
            71: "Lätt snöfall",
            73: "Snöfall",
            75: "Kraftigt snöfall",
            80: "Regnskurar",
            81: "Regnskurar",
            82: "Kraftiga regnskurar",
            95: "Åskväder",
            96: "Åskväder med hagel",
            99: "Kraftigt åskväder"
        }
    },
};

/* =========================================================
   LANGUAGE SYSTEM
========================================================= */

let currentLanguage =
    localStorage.getItem("language") || "hu";


function getTranslation(key) {

    const language =
        translations[currentLanguage];

    const parts =
        key.split(".");

    let value =
        language;

    for (const part of parts) {

        if (
            value &&
            Object.prototype.hasOwnProperty.call(
                value,
                part
            )
        ) {

            value = value[part];

        } else {

            return key;

        }

    }

    return value;

}


function updateTranslatedElements() {

    document
        .querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key =
                element.dataset.i18n;

            const translation =
                getTranslation(key);

            if (translation !== key) {

                element.textContent =
                    translation;

            }

        });

}


function setLanguage(language) {

    if (!translations[language]) {
        return;
    }

    currentLanguage =
        language;

    localStorage.setItem(
        "language",
        language
    );

    document.documentElement.lang =
        translations[language].htmlLang;

    updateTranslatedElements();

    updateLanguageButton();

    updateClock();

    updateDeviceInfo();

    updateWeatherText();

    updateWeatherLocationText();

    updateExchangeText();

    updateStatusUI();

   updateSpotifyText();

}


/* =========================================================
   LANGUAGE BUTTON
========================================================= */

const languageToggle =
    document.getElementById(
        "languageToggle"
    );

const languageSelector =
    document.querySelector(
        ".language-selector"
    );


function updateLanguageButton() {

    const currentLanguageElement =
        document.getElementById(
            "currentLanguage"
        );

    if (currentLanguageElement) {

        currentLanguageElement.textContent =
            currentLanguage.toUpperCase();

    }

    document
        .querySelectorAll(
            ".language-menu button"
        )
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.language ===
                currentLanguage
            );

        });

}


if (
    languageToggle &&
    languageSelector
) {

    languageToggle.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            languageSelector.classList.toggle(
                "active"
            );

            languageToggle.setAttribute(
                "aria-expanded",
                languageSelector.classList.contains(
                    "active"
                )
            );

        }
    );

}


document
    .querySelectorAll(
        ".language-menu button"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                setLanguage(
                    button.dataset.language
                );

                if (languageSelector) {

                    languageSelector.classList.remove(
                        "active"
                    );

                }

                if (languageToggle) {

                    languageToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            }
        );

    });


/* =========================================================
   STATUS SYSTEM
========================================================= */

const statusToggle =
    document.getElementById(
        "statusToggle"
    );

const statusMenu =
    document.getElementById(
        "statusMenu"
    );

const statusSelector =
    document.querySelector(
        ".status-selector"
    );

const statusText =
    document.getElementById(
        "statusText"
    );

const statusDot =
    document.getElementById(
        "statusDot"
    );


const statusTranslations = {

    online: "status.online",
    offline: "status.offline",
    invisible: "status.invisible"

};


let currentStatus =
    localStorage.getItem(
        "status"
    ) || "online";


function updateStatusUI() {

    if (
        !statusToggle ||
        !statusText ||
        !statusDot
    ) {
        return;
    }

    const statusKey =
        statusTranslations[currentStatus] ||
        statusTranslations.online;

    statusText.textContent =
        getTranslation(statusKey);

    statusToggle.classList.remove(
        "status-online",
        "status-offline",
        "status-invisible"
    );

    statusToggle.classList.add(
        `status-${currentStatus}`
    );

    statusDot.classList.remove(
        "status-online",
        "status-offline",
        "status-invisible"
    );

    statusDot.classList.add(
        `status-${currentStatus}`
    );

    document
        .querySelectorAll(
            ".status-menu button"
        )
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.status ===
                currentStatus
            );

        });

}


function setStatus(status) {

    if (
        ![
            "online",
            "offline",
            "invisible"
        ].includes(status)
    ) {
        return;
    }

    currentStatus =
        status;

    localStorage.setItem(
        "status",
        status
    );

    updateStatusUI();

}


if (
    statusToggle &&
    statusSelector
) {

    statusToggle.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            statusSelector.classList.toggle(
                "active"
            );

            statusToggle.setAttribute(
                "aria-expanded",
                statusSelector.classList.contains(
                    "active"
                )
            );

        }
    );

}


document
    .querySelectorAll(
        ".status-menu button"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                setStatus(
                    button.dataset.status
                );

                if (statusSelector) {

                    statusSelector.classList.remove(
                        "active"
                    );

                }

                if (statusToggle) {

                    statusToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            }
        );

    });


/* =========================================================
   ACCESSIBILITY SYSTEM
========================================================= */

const accessibilitySelector =
    document.getElementById(
        "accessibilitySelector"
    );

const accessibilityToggle =
    document.getElementById(
        "accessibilityToggle"
    );

const accessibilityPanel =
    document.getElementById(
        "accessibilityPanel"
    );

const accessibilityLarge =
    document.getElementById(
        "accessibilityLarge"
    );

const accessibilityXLarge =
    document.getElementById(
        "accessibilityXLarge"
    );

const accessibilityContrast =
    document.getElementById(
        "accessibilityContrast"
    );

const accessibilityReadable =
    document.getElementById(
        "accessibilityReadable"
    );

const accessibilityLinks =
    document.getElementById(
        "accessibilityLinks"
    );

const accessibilityMotion =
    document.getElementById(
        "accessibilityMotion"
    );

const accessibilityTargets =
    document.getElementById(
        "accessibilityTargets"
    );

const accessibilityKeyboard =
    document.getElementById(
        "accessibilityKeyboard"
    );

const accessibilityReset =
    document.getElementById(
        "accessibilityReset"
    );


/*
    Az Accessibility beállítások külön
    localStorage objektumban kerülnek mentésre.
*/

const defaultAccessibilitySettings = {

    fontSize: "normal",

    contrast: false,

    readable: false,

    links: false,

    motion: false,

    targets: false,

    keyboard: false

};


let accessibilitySettings = {

    ...defaultAccessibilitySettings

};


function loadAccessibilitySettings() {

    try {

        const saved =
            localStorage.getItem(
                "accessibilitySettings"
            );

        if (!saved) {
            return;
        }

        const parsed =
            JSON.parse(saved);

        accessibilitySettings = {

            ...defaultAccessibilitySettings,

            ...parsed

        };

        if (
            ![
                "normal",
                "large",
                "xlarge"
            ].includes(
                accessibilitySettings.fontSize
            )
        ) {

            accessibilitySettings.fontSize =
                "normal";

        }

    } catch (error) {

        console.warn(
            "Accessibility settings could not be loaded:",
            error
        );

        accessibilitySettings = {
            ...defaultAccessibilitySettings
        };

    }

}


function saveAccessibilitySettings() {

    localStorage.setItem(
        "accessibilitySettings",
        JSON.stringify(
            accessibilitySettings
        )
    );

}


function applyAccessibilitySettings() {

    const body =
        document.body;

    if (!body) {
        return;
    }


    /*
        Betűméret
    */

    body.classList.remove(
        "accessibility-large",
        "accessibility-xlarge"
    );


    if (
        accessibilitySettings.fontSize ===
        "large"
    ) {

        body.classList.add(
            "accessibility-large"
        );

    }


    if (
        accessibilitySettings.fontSize ===
        "xlarge"
    ) {

        body.classList.add(
            "accessibility-xlarge"
        );

    }


    /*
        Magas kontraszt
    */

    body.classList.toggle(
        "accessibility-high-contrast",
        accessibilitySettings.contrast
    );


    /*
        Olvasható betűtípus
    */

    body.classList.toggle(
        "accessibility-readable-font",
        accessibilitySettings.readable
    );


    /*
        Linkek kiemelése
    */

    body.classList.toggle(
        "accessibility-highlight-links",
        accessibilitySettings.links
    );


    /*
        Animációk kikapcsolása
    */

    body.classList.toggle(
        "accessibility-reduce-motion",
        accessibilitySettings.motion
    );


    /*
        Nagyobb kattintási felület
    */

    body.classList.toggle(
        "accessibility-large-targets",
        accessibilitySettings.targets
    );


    /*
        Billentyűzet mód
    */

    body.classList.toggle(
        "accessibility-keyboard-mode",
        accessibilitySettings.keyboard
    );


    updateAccessibilityButtons();

}


function updateAccessibilityButtons() {

    const buttons = {

        fontSize: {
            large: accessibilityLarge,
            xlarge: accessibilityXLarge
        },

        contrast: accessibilityContrast,

        readable: accessibilityReadable,

        links: accessibilityLinks,

        motion: accessibilityMotion,

        targets: accessibilityTargets,

        keyboard: accessibilityKeyboard

    };


    if (buttons.fontSize.large) {

        buttons.fontSize.large.setAttribute(
            "aria-pressed",
            accessibilitySettings.fontSize ===
            "large"
                ? "true"
                : "false"
        );

        buttons.fontSize.large.classList.toggle(
            "active",
            accessibilitySettings.fontSize ===
            "large"
        );

    }


    if (buttons.fontSize.xlarge) {

        buttons.fontSize.xlarge.setAttribute(
            "aria-pressed",
            accessibilitySettings.fontSize ===
            "xlarge"
                ? "true"
                : "false"
        );

        buttons.fontSize.xlarge.classList.toggle(
            "active",
            accessibilitySettings.fontSize ===
            "xlarge"
        );

    }


    const toggleSettings = [

        [
            buttons.contrast,
            accessibilitySettings.contrast
        ],

        [
            buttons.readable,
            accessibilitySettings.readable
        ],

        [
            buttons.links,
            accessibilitySettings.links
        ],

        [
            buttons.motion,
            accessibilitySettings.motion
        ],

        [
            buttons.targets,
            accessibilitySettings.targets
        ],

        [
            buttons.keyboard,
            accessibilitySettings.keyboard
        ]

    ];


    toggleSettings.forEach(
        ([button, state]) => {

            if (!button) {
                return;
            }

            button.setAttribute(
                "aria-pressed",
                state
                    ? "true"
                    : "false"
            );

            button.classList.toggle(
                "active",
                state
            );

        }
    );

}


function setAccessibilityFontSize(size) {

    if (
        ![
            "normal",
            "large",
            "xlarge"
        ].includes(size)
    ) {
        return;
    }

    /*
        Ha ugyanarra a beállításra kattintunk,
        visszaáll normál méretre.
    */

    if (
        accessibilitySettings.fontSize ===
        size
    ) {

        accessibilitySettings.fontSize =
            "normal";

    } else {

        accessibilitySettings.fontSize =
            size;

    }

    saveAccessibilitySettings();

    applyAccessibilitySettings();

}


function toggleAccessibilitySetting(
    setting
) {

    if (
        !Object.prototype.hasOwnProperty.call(
            accessibilitySettings,
            setting
        )
    ) {
        return;
    }


    if (
        setting === "fontSize"
    ) {
        return;
    }


    accessibilitySettings[setting] =
        !accessibilitySettings[setting];


    saveAccessibilitySettings();

    applyAccessibilitySettings();

}


function resetAccessibilitySettings() {

    accessibilitySettings = {

        ...defaultAccessibilitySettings

    };

    saveAccessibilitySettings();

    applyAccessibilitySettings();

}


/*
    Accessibility panel megnyitása / bezárása
*/

if (
    accessibilityToggle &&
    accessibilitySelector
) {

    accessibilityToggle.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            const isActive =
                accessibilitySelector.classList.toggle(
                    "active"
                );

            accessibilityToggle.setAttribute(
                "aria-expanded",
                isActive
                    ? "true"
                    : "false"
            );

        }
    );

}


/*
    A panel belsejében lévő kattintások
    ne zárják be a panelt.
*/

if (accessibilityPanel) {

    accessibilityPanel.addEventListener(
        "click",
        event => {

            event.stopPropagation();

        }
    );

}


/*
    Betűméret
*/

if (accessibilityLarge) {

    accessibilityLarge.addEventListener(
        "click",
        () => {

            setAccessibilityFontSize(
                "large"
            );

        }
    );

}


if (accessibilityXLarge) {

    accessibilityXLarge.addEventListener(
        "click",
        () => {

            setAccessibilityFontSize(
                "xlarge"
            );

        }
    );

}


/*
    Egyéb Accessibility beállítások
*/

if (accessibilityContrast) {

    accessibilityContrast.addEventListener(
        "click",
        () => {

            toggleAccessibilitySetting(
                "contrast"
            );

        }
    );

}


if (accessibilityReadable) {

    accessibilityReadable.addEventListener(
        "click",
        () => {

            toggleAccessibilitySetting(
                "readable"
            );

        }
    );

}


if (accessibilityLinks) {

    accessibilityLinks.addEventListener(
        "click",
        () => {

            toggleAccessibilitySetting(
                "links"
            );

        }
    );

}


if (accessibilityMotion) {

    accessibilityMotion.addEventListener(
        "click",
        () => {

            toggleAccessibilitySetting(
                "motion"
            );

        }
    );

}


if (accessibilityTargets) {

    accessibilityTargets.addEventListener(
        "click",
        () => {

            toggleAccessibilitySetting(
                "targets"
            );

        }
    );

}


if (accessibilityKeyboard) {

    accessibilityKeyboard.addEventListener(
        "click",
        () => {

            toggleAccessibilitySetting(
                "keyboard"
            );

        }
    );

}


/*
    Reset
*/

if (accessibilityReset) {

    accessibilityReset.addEventListener(
        "click",
        () => {

            resetAccessibilitySettings();

        }
    );

}


/*
    Accessibility beállítások betöltése
    az oldal indulásakor.
*/

loadAccessibilitySettings();

applyAccessibilitySettings();


/* =========================================================
   CLOSE DROPDOWNS
========================================================= */

document.addEventListener(
    "click",
    () => {

        if (languageSelector) {

            languageSelector.classList.remove(
                "active"
            );

        }


        if (languageToggle) {

            languageToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }


        if (statusSelector) {

            statusSelector.classList.remove(
                "active"
            );

        }


        if (statusToggle) {

            statusToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }


        if (accessibilitySelector) {

            accessibilitySelector.classList.remove(
                "active"
            );

        }


        if (accessibilityToggle) {

            accessibilityToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }
);


/*
    Escape billentyűvel minden dropdown bezárása.
*/

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key !==
            "Escape"
        ) {
            return;
        }


        if (languageSelector) {

            languageSelector.classList.remove(
                "active"
            );

        }


        if (languageToggle) {

            languageToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }


        if (statusSelector) {

            statusSelector.classList.remove(
                "active"
            );

        }


        if (statusToggle) {

            statusToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }


        if (accessibilitySelector) {

            accessibilitySelector.classList.remove(
                "active"
            );

        }


        if (accessibilityToggle) {

            accessibilityToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }


        if (nav) {

            nav.classList.remove(
                "active"
            );

        }


        if (menuToggle) {

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }
);


/* =========================================================
   THEME
========================================================= */

const themeToggle =
    document.getElementById(
        "themeToggle"
    );

const themeIcon =
    document.getElementById(
        "themeIcon"
    );


function applyTheme(theme) {

    if (theme === "dark") {

        document.body.classList.add(
            "dark"
        );

        if (themeIcon) {

            themeIcon.textContent =
                "☀";

        }

    } else {

        document.body.classList.remove(
            "dark"
        );

        if (themeIcon) {

            themeIcon.textContent =
                "☾";

        }

    }

}


const savedTheme =
    localStorage.getItem(
        "theme"
    ) || "light";


applyTheme(
    savedTheme
);


if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        () => {

            const isDark =
                document.body.classList.contains(
                    "dark"
                );

            const newTheme =
                isDark
                    ? "light"
                    : "dark";

            localStorage.setItem(
                "theme",
                newTheme
            );

            applyTheme(
                newTheme
            );

        }
    );

}


/* =========================================================
   MOBILE MENU
========================================================= */

const menuToggle =
    document.getElementById(
        "menuToggle"
    );

const nav =
    document.getElementById(
        "nav"
    );


if (
    menuToggle &&
    nav
) {

    menuToggle.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            nav.classList.toggle(
                "active"
            );

            menuToggle.setAttribute(
                "aria-expanded",
                nav.classList.contains(
                    "active"
                )
            );

        }
    );


    nav.addEventListener(
        "click",
        event => {

            event.stopPropagation();

        }
    );


    document
        .querySelectorAll(
            ".nav a"
        )
        .forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    nav.classList.remove(
                        "active"
                    );

                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }
            );

        });

}


/* =========================================================
   CLOCK
========================================================= */

const clockElement =
    document.getElementById(
        "clock"
    );

const dateElement =
    document.getElementById(
        "date"
    );

const timezoneElement =
    document.getElementById(
        "timezone"
    );

const todayInfo =
    document.getElementById(
        "todayInfo"
    );


function getLocale() {

    return {

        hu: "hu-HU",
        en: "en-GB",
        sv: "sv-SE",

    }[
        currentLanguage
    ] || "hu-HU";

}


function updateClock() {

    const now =
        new Date();

    const locale =
        getLocale();


    if (clockElement) {

        clockElement.textContent =
            new Intl.DateTimeFormat(
                locale,
                {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit"
                }
            ).format(now);

    }


    const date =
        new Intl.DateTimeFormat(
            locale,
            {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
            }
        ).format(now);


    if (dateElement) {

        dateElement.textContent =
            date;

    }


    if (todayInfo) {

        todayInfo.textContent =
            date;

    }


    const timezone =
        Intl.DateTimeFormat()
            .resolvedOptions()
            .timeZone ||
        "Europe (Budapest)";


    if (timezoneElement) {

        timezoneElement.textContent =
            timezone;

    }

}


updateClock();


setInterval(
    updateClock,
    1000
);


/* =========================================================
   DEVICE INFO
========================================================= */

const deviceInfo =
    document.getElementById(
        "deviceInfo"
    );

const deviceIcon =
    document.getElementById(
        "deviceIcon"
    );


function updateDeviceInfo() {

    if (!deviceInfo) {
        return;
    }


    const width =
        window.innerWidth;

    const userAgent =
        navigator.userAgent.toLowerCase();


    const isWatch =
        width <= 250 ||
        /watch|sm-watch|wear os|wearos/.test(
            userAgent
        );


    const isTablet =
        !isWatch &&
        (
            /ipad|tablet|android(?!.*mobile)/.test(
                userAgent
            ) ||
            (
                navigator.maxTouchPoints > 1 &&
                width > 650 &&
                width <= 1100
            )
        );


    const isMobile =
        !isWatch &&
        !isTablet &&
        (
            /iphone|ipod|android.*mobile|windows phone|mobile/.test(
                userAgent
            ) ||
            width <= 650
        );


    if (isWatch) {

        deviceInfo.textContent =
            getTranslation(
                "quick.watch"
            );

        if (deviceIcon) {

            deviceIcon.textContent =
                "⌚";

        }

    } else if (isMobile) {

        deviceInfo.textContent =
            getTranslation(
                "quick.mobile"
            );

        if (deviceIcon) {

            deviceIcon.textContent =
                "📱";

        }

    } else if (isTablet) {

        deviceInfo.textContent =
            getTranslation(
                "quick.tablet"
            );

        if (deviceIcon) {

            deviceIcon.textContent =
                "📲";

        }

    } else {

        deviceInfo.textContent =
            getTranslation(
                "quick.desktop"
            );

        if (deviceIcon) {

            deviceIcon.textContent =
                "💻";

        }

    }

}


updateDeviceInfo();


window.addEventListener(
    "resize",
    updateDeviceInfo
);


/* =========================================================
   WEATHER
========================================================= */

const weatherLocation =
    document.getElementById(
        "weatherLocation"
    );

const weatherIcon =
    document.getElementById(
        "weatherIcon"
    );

const temperature =
    document.getElementById(
        "temperature"
    );

const weatherDescription =
    document.getElementById(
        "weatherDescription"
    );

const wind =
    document.getElementById(
        "wind"
    );

const humidity =
    document.getElementById(
        "humidity"
    );

const lastUpdated =
    document.getElementById(
        "lastUpdated"
    );

const refreshWeather =
    document.getElementById(
        "refreshWeather"
    );


let weatherCoordinates = {

    latitude: 47.1747,

    longitude: 20.1940,

    name: "Szolnok"

};


/* =========================================================
   WEATHER CODE
========================================================= */

function weatherCodeInfo(code) {

    const icons = {

        0: "☀️",
        1: "🌤️",
        2: "⛅",
        3: "☁️",
        45: "🌫️",
        48: "🌫️",
        51: "🌦️",
        53: "🌦️",
        55: "🌧️",
        61: "🌦️",
        63: "🌧️",
        65: "🌧️",
        71: "🌨️",
        73: "❄️",
        75: "❄️",
        80: "🌦️",
        81: "🌧️",
        82: "⛈️",
        95: "⛈️",
        96: "⛈️",
        99: "⛈️"

    };


    return {

        text:
            translations[currentLanguage]
                .weatherCodes[code] ||
            "Unknown weather",

        icon:
            icons[code] ||
            "🌡️"

    };

}


/* =========================================================
   WEATHER TRANSLATION
========================================================= */

function updateWeatherText() {

    if (
        weatherDescription &&
        weatherDescription.dataset.apiLoaded !==
        "true"
    ) {

        weatherDescription.textContent =
            getTranslation(
                "weather.loading"
            );

    }

}


function updateWeatherLocationText() {

    if (!weatherLocation) {
        return;
    }

    if (
        weatherCoordinates.name ===
        "Aktuális hely"
    ) {

        weatherLocation.textContent =
            getCurrentLocationText();

    }

}


/* =========================================================
   LOCATION
========================================================= */

function getUserLocation() {

    return new Promise(
        resolve => {

            if (!navigator.geolocation) {

                console.warn(
                    "Geolocation is not supported."
                );

                resolve();

                return;

            }


            navigator.geolocation.getCurrentPosition(

                position => {

                    weatherCoordinates = {

                        latitude:
                            position.coords.latitude,

                        longitude:
                            position.coords.longitude,

                        name:
                            "Aktuális hely"

                    };

                    resolve();

                },

                error => {

                    console.warn(
                        "Geolocation failed:",
                        error.message
                    );

                    resolve();

                },

                {

                    enableHighAccuracy: false,

                    timeout: 10000,

                    maximumAge: 600000

                }

            );

        }
    );

}


/* =========================================================
   WEATHER API
========================================================= */

async function loadWeather() {

    if (!weatherDescription) {
        return;
    }


    weatherDescription.dataset.apiLoaded =
        "false";


    weatherDescription.textContent =
        getTranslation(
            "weather.loading"
        );


    try {

        const url =
            "https://api.open-meteo.com/v1/forecast" +
            `?latitude=${weatherCoordinates.latitude}` +
            `&longitude=${weatherCoordinates.longitude}` +
            "&current=" +
            "temperature_2m," +
            "relative_humidity_2m," +
            "weather_code," +
            "wind_speed_10m" +
            "&timezone=auto";


        const response =
            await fetch(url);


        if (!response.ok) {

            throw new Error(
                `HTTP error: ${response.status}`
            );

        }


        const data =
            await response.json();


        if (!data.current) {

            throw new Error(
                "No current weather data."
            );

        }


        const current =
            data.current;


        const info =
            weatherCodeInfo(
                current.weather_code
            );


        if (weatherLocation) {

            weatherLocation.textContent =
                weatherCoordinates.name ===
                "Aktuális hely"
                    ? getCurrentLocationText()
                    : weatherCoordinates.name;

        }


        if (weatherIcon) {

            weatherIcon.textContent =
                info.icon;

        }


        if (temperature) {

            temperature.textContent =
                Math.round(
                    current.temperature_2m
                );

        }


        weatherDescription.textContent =
            info.text;

        weatherDescription.dataset.apiLoaded =
            "true";


        if (wind) {

            wind.textContent =
                `${Math.round(
                    current.wind_speed_10m
                )} km/h`;

        }


        if (humidity) {

            humidity.textContent =
                `${Math.round(
                    current.relative_humidity_2m
                )}%`;

        }


        if (lastUpdated) {

            lastUpdated.textContent =
                `${getTranslation(
                    "exchange.updated"
                )}: ${
                    new Date().toLocaleTimeString(
                        getLocale(),
                        {
                            hour: "2-digit",
                            minute: "2-digit"
                        }
                    )
                }`;

        }


    } catch (error) {

        console.error(
            "Weather error:",
            error
        );


        weatherDescription.textContent =
            getTranslation(
                "weather.unavailable"
            );

        weatherDescription.dataset.apiLoaded =
            "false";


        if (weatherLocation) {

            weatherLocation.textContent =
                weatherCoordinates.name ===
                "Aktuális hely"
                    ? getCurrentLocationText()
                    : weatherCoordinates.name;

        }


        if (temperature) {

            temperature.textContent =
                "--";

        }


        if (wind) {

            wind.textContent =
                "-- km/h";

        }


        if (humidity) {

            humidity.textContent =
                "--%";

        }

    }

}


function getCurrentLocationText() {

    const names = {

        hu: "Aktuális hely",
        en: "Current location",
        sv: "Aktuell plats",

    };

    return names[currentLanguage];

}


/* =========================================================
   INITIALIZE WEATHER
========================================================= */

async function initializeWeather() {

    await getUserLocation();

    await loadWeather();

}


initializeWeather();


/* =========================================================
   MANUAL WEATHER REFRESH
========================================================= */

if (refreshWeather) {

    refreshWeather.addEventListener(
        "click",
        async () => {

            refreshWeather.disabled =
                true;

            refreshWeather.textContent =
                "↻ ...";


            await loadWeather();


            refreshWeather.disabled =
                false;

            refreshWeather.textContent =
                getTranslation(
                    "weather.refresh"
                );

        }
    );

}


setInterval(
    loadWeather,
    10 * 60 * 1000
);


/* =========================================================
   EXCHANGE RATES
========================================================= */

const eurHuf =
    document.getElementById(
        "eurHuf"
    );

const usdHuf =
    document.getElementById(
        "usdHuf"
    );

const gbpHuf =
    document.getElementById(
        "gbpHuf"
    );

const chfHuf =
    document.getElementById(
        "chfHuf"
    );

const exchangeUpdated =
    document.getElementById(
        "exchangeUpdated"
    );


function updateExchangeText() {

    if (!exchangeUpdated) {
        return;
    }

    if (
        exchangeUpdated.textContent.includes(
            "..."
        ) ||
        exchangeUpdated.textContent === ""
    ) {

        exchangeUpdated.textContent =
            getTranslation(
                "exchange.loading"
            );

    }

}


async function loadExchangeRates() {

    try {

        if (exchangeUpdated) {

            exchangeUpdated.textContent =
                getTranslation(
                    "exchange.loading"
                );

        }


        const currencies =
            await Promise.all([

                fetch(
                    "https://api.frankfurter.dev/v2/rate/eur/huf"
                ).then(response => {

                    if (!response.ok) {

                        throw new Error(
                            "EUR/HUF API error"
                        );

                    }

                    return response.json();

                }),

                fetch(
                    "https://api.frankfurter.dev/v2/rate/usd/huf"
                ).then(response => {

                    if (!response.ok) {

                        throw new Error(
                            "USD/HUF API error"
                        );

                    }

                    return response.json();

                }),

                fetch(
                    "https://api.frankfurter.dev/v2/rate/gbp/huf"
                ).then(response => {

                    if (!response.ok) {

                        throw new Error(
                            "GBP/HUF API error"
                        );

                    }

                    return response.json();

                }),

                fetch(
                    "https://api.frankfurter.dev/v2/rate/chf/huf"
                ).then(response => {

                    if (!response.ok) {

                        throw new Error(
                            "CHF/HUF API error"
                        );

                    }

                    return response.json();

                })

            ]);


        const eur =
            currencies[0].rate;

        const usd =
            currencies[1].rate;

        const gbp =
            currencies[2].rate;

        const chf =
            currencies[3].rate;


        if (eurHuf) {

            eurHuf.textContent =
                `${eur.toFixed(2)} Ft`;

        }


        if (usdHuf) {

            usdHuf.textContent =
                `${usd.toFixed(2)} Ft`;

        }


        if (gbpHuf) {

            gbpHuf.textContent =
                `${gbp.toFixed(2)} Ft`;

        }


        if (chfHuf) {

            chfHuf.textContent =
                `${chf.toFixed(2)} Ft`;

        }


        if (exchangeUpdated) {

            exchangeUpdated.textContent =
                `${getTranslation(
                    "exchange.updated"
                )}: ${
                    new Date().toLocaleTimeString(
                        getLocale(),
                        {
                            hour: "2-digit",
                            minute: "2-digit"
                        }
                    )
                }`;

        }


    } catch (error) {

        console.error(
            "Exchange rate error:",
            error
        );


        if (exchangeUpdated) {

            exchangeUpdated.textContent =
                getTranslation(
                    "exchange.unavailable"
                );

        }

    }

}


loadExchangeRates();


setInterval(
    loadExchangeRates,
    30 * 60 * 1000
);


/* =========================================================
   YEAR
========================================================= */

const yearElement =
    document.getElementById(
        "year"
    );


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


/* =========================================================
   INITIAL LANGUAGE
========================================================= */

setLanguage(
    currentLanguage
);


/* =========================================================
   INITIAL STATUS
========================================================= */

setStatus(
    currentStatus
);


/* =========================================================
   FINAL ACCESSIBILITY SYNC
========================================================= */

loadAccessibilitySettings();

applyAccessibilitySettings();


/* ===== SNAKE MINI JÁTÉK – JAVÍTOTT VERZIÓ ===== */

(() => {
    const canvas = document.getElementById("snakeCanvas");
    const startButton = document.getElementById("snakeStart");
    const scoreElement = document.getElementById("snakeScore");
    const bestElement = document.getElementById("snakeBest");
    const statusElement = document.getElementById("snakeStatus");

    if (!canvas || !startButton || !scoreElement ||
        !bestElement || !statusElement) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cell = 15;
    const cellsX = Math.floor(canvas.width / cell);
    const cellsY = Math.floor(canvas.height / cell);

    let snake = [];
    let food = null;
    let direction = { x: 1, y: 0 };
    let nextDirection = { x: 1, y: 0 };
    let score = 0;
    let best = 0;
    let timer = null;
    let running = false;

    try {
        best = Number(localStorage.getItem("snakeBest")) || 0;
    } catch (_) {}

    bestElement.textContent = best;

    function placeFood() {
        const empty = [];

        for (let y = 0; y < cellsY; y++) {
            for (let x = 0; x < cellsX; x++) {
                if (!snake.some(p => p.x === x && p.y === y)) {
                    empty.push({ x, y });
                }
            }
        }

        food = empty.length
            ? empty[Math.floor(Math.random() * empty.length)]
            : null;
    }

    function draw() {
        const dark = document.body.classList.contains("dark");

        ctx.fillStyle = dark ? "#101a19" : "#f3fbff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = dark ? "#1b302b" : "#dcece5";
        ctx.lineWidth = 0.5;

        for (let x = 0; x <= cellsX; x++) {
            ctx.beginPath();
            ctx.moveTo(x * cell, 0);
            ctx.lineTo(x * cell, canvas.height);
            ctx.stroke();
        }

        for (let y = 0; y <= cellsY; y++) {
            ctx.beginPath();
            ctx.moveTo(0, y * cell);
            ctx.lineTo(canvas.width, y * cell);
            ctx.stroke();
        }

        if (food) {
            ctx.fillStyle = "#ff5d68";
            ctx.beginPath();
            ctx.arc(
                food.x * cell + cell / 2,
                food.y * cell + cell / 2,
                cell * 0.38, 0, Math.PI * 2
            );
            ctx.fill();
        }

        snake.forEach((part, index) => {
            ctx.fillStyle = index === 0
                ? (dark ? "#a3ffbd" : "#075e35")
                : (dark ? "#1ed760" : "#128a4a");

            ctx.beginPath();
            ctx.roundRect(
                part.x * cell + 1,
                part.y * cell + 1,
                cell - 2,
                cell - 2,
                4
            );
            ctx.fill();
        });
    }

    function startGame() {
        clearInterval(timer);

        snake = [
            { x: 6, y: 10 },
            { x: 5, y: 10 },
            { x: 4, y: 10 }
        ];

        direction = { x: 1, y: 0 };
        nextDirection = { x: 1, y: 0 };
        score = 0;
        running = true;

        placeFood();
        scoreElement.textContent = score;
        statusElement.textContent =
           translations[currentLanguage].snake.statusPlaying;
       startButton.textContent =
          translations[currentLanguage].snake.restart;

        draw();
        timer = setInterval(tick, 130);
    }

    function endGame(message) {
        clearInterval(timer);
        timer = null;
        running = false;
        statusElement.textContent = message;
        startButton.textContent =
           translations[currentLanguage].snake.newGame;
    }

    function tick() {
        direction = { ...nextDirection };

        const head = {
            x: snake[0].x + direction.x,
            y: snake[0].y + direction.y
        };

        const eating = food &&
            head.x === food.x && head.y === food.y;

        const body = eating ? snake : snake.slice(0, -1);

        if (
            head.x < 0 || head.x >= cellsX ||
            head.y < 0 || head.y >= cellsY ||
            body.some(p => p.x === head.x && p.y === head.y)
        ) {
            endGame(
               translations[currentLanguage].snake.statusGameOver
               .replace("{score}", score)
            );
            return;
        }

        snake.unshift(head);

        if (eating) {
            score++;
            scoreElement.textContent = score;

            if (score > best) {
                best = score;
                bestElement.textContent = best;

                try {
                    localStorage.setItem("snakeBest", String(best));
                } catch (_) {}
            }

            placeFood();

            if (!food) {
                draw();
                endGame(translations[currentLanguage].snake.statusWon);
                return;
            }
        } else {
            snake.pop();
        }

        draw();
    }

    function changeDirection(name) {
        if (!running) return;

        const directions = {
            up:    { x: 0, y: -1 },
            down:  { x: 0, y: 1 },
            left:  { x: -1, y: 0 },
            right: { x: 1, y: 0 }
        };

        const proposed = directions[name];
        if (!proposed) return;

        if (
            proposed.x === -direction.x &&
            proposed.y === -direction.y
        ) return;

        nextDirection = proposed;
    }

    startButton.addEventListener("click", startGame);

    document.querySelectorAll("[data-snake-dir]").forEach(button => {
        button.addEventListener("click", () => {
            changeDirection(button.dataset.snakeDir);
        });
    });

    document.addEventListener("keydown", event => {
        const keys = {
            ArrowUp: "up",
            ArrowDown: "down",
            ArrowLeft: "left",
            ArrowRight: "right"
        };

        const name = keys[event.key];

        if (name && running) {
            event.preventDefault();
            changeDirection(name);
        }
    });

    const themeButton = document.getElementById("themeToggle");
    if (themeButton) {
        themeButton.addEventListener("click", () => {
            requestAnimationFrame(draw);
        });
    }

    snake = [
        { x: 6, y: 10 },
        { x: 5, y: 10 },
        { x: 4, y: 10 }
    ];

    placeFood();
    
    statusElement.textContent =
        translations[currentLanguage].snake.statusReady;
   draw();
})();

function updateSpotifyText() {
    const container = document.getElementById("nowPlaying");
    const artistCard = document.getElementById("artistCard");

    if (!container) return;

    const title = document.getElementById("spotifyTitle");
    const label = document.getElementById("spotifyLabel");

    if (title) {
        title.textContent = getTranslation("spotify.title");
    }

    if (label) {
        label.textContent = getTranslation("spotify.label");
    }

    // Ha nincs éppen zene, a megfelelő nyelvű
    // üzenet jelenjen meg.
    if (container.dataset.spotifyState === "idle") {
        container.textContent = getTranslation("spotify.notPlaying");
    }

    if (container.dataset.spotifyState === "error") {
        container.textContent = getTranslation("spotify.unavailable");
    }

    // A dinamikusan létrehozott képek alternatív
    // szövegét is frissítjük.
    const cover = container.querySelector(".now-playing-cover");

    if (cover) {
        cover.alt = getTranslation("spotify.albumCover");
    }

    const artistImage = document.getElementById("artistProfileImage");

    if (artistImage && artistImage.getAttribute("src")) {
        artistImage.alt = getTranslation("spotify.artistImage");
    }

    const profileHeading = 
       document.getElementById("artistProfileHeading");
   if (profileHeading) {
      profileHeading.textContent =
         getTranslation("spotify.artistProfile");
   }

    const profileLink = document.getElementById("artistProfileLink");

    if (profileLink) {
        profileLink.setAttribute("aria-label", getTranslation("spotify.profileLink"));
        profileLink.title = getTranslation("spotify.profileLink");
    }
}


const WORKER_URL =
    "https://spotify-now-playing.ballaarpi0318.workers.dev";

async function updateNowPlaying() {
    const container = document.getElementById("nowPlaying");
    const artistCard = document.getElementById("artistCard");

    if (!container) return;

    try {
        const response = await fetch(
            `${WORKER_URL}/now-playing`,
            { cache: "no-store" }
        );

        if (!response.ok) {
            throw new Error("Spotify-adatok nem érhetők el.");
        }

        const data = await response.json();
       console.log("Spotify adatok:", data);
       console.log("Előadói profil:", data.artistProfile);
       console.log("ÉLETRAJZ:", data.artistProfile?.bio);
       console.log("ÉLETRAJZ HOSSZA:", data.artistProfile?.bio?.length);
       console.log("Teljes Spotify válasz:", data);
       console.log("Artist profile:", data.artistProfile);
       console.log("Artist bio:", data.artistProfile?.bio);

        if (!data.isPlaying || !data.title) {
           container.dataset.spotifyState = "idle";
           container.textContent = getTranslation("spotify.notPlaying");

            if (artistCard) {
                artistCard.hidden = true;
            }

            return;
        }

        // A dal kártyája
        const row = document.createElement("div");
        row.className = "now-playing-content";

        if (data.cover) {
            const img = document.createElement("img");
            img.className = "now-playing-cover";
            img.src = data.cover;
            img.alt = getTranslation("spotify.albumCover");

            row.appendChild(img);
        }

        const info = document.createElement("div");
        info.className = "now-playing-info";

        const title = document.createElement("p");
        title.className = "now-playing-title";
        title.textContent = data.title;

        const artist = document.createElement("p");
        artist.className = "now-playing-artist";
        artist.textContent = data.artist || "";

        info.append(title, artist);
        row.appendChild(info);
        container.dataset.spotifyState = "playing";
        container.replaceChildren(row);

      // Az előadó adatlapja
      const profile = data.artistProfile;

      if (artistCard && profile && profile.name) {
          const profileImage =
              document.getElementById("artistProfileImage");

          const profileName =
              document.getElementById("artistProfileName");

          const bio =
              document.getElementById("artistBio");

          const profileLink =
              document.getElementById("artistProfileLink");

          if (profileName) {
              profileName.textContent = profile.name;
          }

          if (profileImage) {
              profileImage.alt = getTranslation("spotify.artistImage");

              if (profile.image) {
                  profileImage.src = profile.image;
                  profileImage.hidden = false;

                  artistCard.style.setProperty(
                      "--artist-background",
                      `url("${profile.image}")`
                  );
              } else {
                  profileImage.removeAttribute("src");
                  profileImage.hidden = true;

                  artistCard.style.removeProperty(
                      "--artist-background"
                  );
              }
          }

          if (bio) {
              bio.textContent = profile.bio || "";
              bio.hidden = !profile.bio;
          }

          if (profileLink) {
              if (profile.url) {
                  profileLink.href = profile.url;
                  profileLink.hidden = false;
                  profileLink.setAttribute(
                      "aria-label",
                      getTranslation("spotify.profileLink")
                  );
                  profileLink.title =
                      getTranslation("spotify.profileLink");
              } else {
                  profileLink.hidden = true;
              }
          }

          artistCard.hidden = false;

      } else if (artistCard) {
          artistCard.hidden = true;
      }


        if (
            artistCard &&
            profile &&
            profile.name &&
            profile.url
        ) {
            const profileLink =
                document.getElementById("artistProfileLink");

            const profileImage =
                document.getElementById("artistProfileImage");

            const profileName =
                document.getElementById("artistProfileName");

            const bio =
                document.getElementById("artistBio");

            profileImage.alt = getTranslation("spotify.artistImage");
            profileName.textContent = profile.name;
           if (profile.image) {
               artistCard.style.setProperty(
                   "--artist-background",
                   `url("${profile.image}")`
               );
           } else {
              artistCard.style.removeProperty("--artist-background");
           }

            if (profile.image) {
                profileImage.src = profile.image;
                profileImage.hidden = false;
            } else {
                profileImage.removeAttribute("src");
                profileImage.hidden = true;
            }

            // A hivatalos Spotify API nem ad életrajzot.
            // Csak ténylegesen rendelkezésre álló szöveget mutatunk.
           bio.textContent = profile.bio || "";
           bio.hidden = !profile.bio;

            artistCard.hidden = false;
        } else if (artistCard) {
            artistCard.hidden = true;
        }
    } catch (error) {
       container.dataset.spotifyState = "error";
       container.textContent = getTranslation("spotify.unavailable");

        if (artistCard) {
            artistCard.hidden = true;
        }

        console.error(error);
    }
}

updateNowPlaying();
setInterval(updateNowPlaying, 20000);

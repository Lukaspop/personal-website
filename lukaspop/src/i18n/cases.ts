import type { CaseSlug, Locale } from "@/lib/routes";

export interface Case {
  role: string;
  lead: string;
  plain: string;
  technical: string;
  demo?: { title: string; text: string; hint: string; labels: Record<string, string> };
  sections: {
    title: string;
    text: string;
    image?: { name: CaseImage; caption: string };
  }[];
}

/** Width and height of the pictures in public/private-images/cases */
export const caseImages = {
  "vsemi-deseti-hacek": [1440, 1010],
  "vsemi-deseti-ukoncit": [1400, 1210],
  "hospodsky-brawl-hlasy": [1600, 900],
  "hospodsky-brawl-robot": [1600, 900],
  "osobni-stranka-drive": [1440, 810],
  // Not a file, drawn in ColorPlus
  "barevne-plus": [1, 1],
  "pixel-dread-bloky": [841, 451],
  "pixel-dread-hra": [1440, 720],
} as const;
export type CaseImage = keyof typeof caseImages;

/** Longer texts of the project pages. Title, year and technologies come from the dictionary. */
export const cases: Record<Locale, Record<CaseSlug, Case>> = {
  cs: {
    "vsemi-deseti": {
      role: "Návrh i vývoj",
      lead: "Trenažér psaní všemi deseti pro českou klávesnici na Macu, včetně háčků, čárek a klávesových zkratek.",
      plain:
        "Program vás naučí psát bez koukání na klávesy. U každého znaku ukáže, který prst má kam sáhnout, a častěji vám dává ta písmena, ve kterých chybujete.",
      technical:
        "Čistý JavaScript bez knihoven a bez sestavení. Pravidla psaní, skládání kol a nápověda jsou samostatné moduly, které nesahají na stránku, takže se testují přímo v Node. Aplikace pro Mac je okno s WebKitem napsané ve Swiftu.",
      demo: {
        title: "Chyby se vracejí",
        text: "Text k opisování se skládá podle toho, co vám nejde. Každé písmeno má váhu a s každou chybou roste. Jedna chyba ale nerozhodne, jinak by se cvičení houpalo ode zdi ke zdi.",
        hint: "Klikněte na písmeno, jako byste v něm udělali chybu.",
        labels: { weight: "váha", line: "Další řádek k opsání", reset: "Začít znovu" },
      },
      sections: [
        {
          title: "Jedno písmeno, dva úhozy",
          text: "Velké Ř nebo ó se na české klávesnici píše nadvakrát: nejdřív háček nebo čárka, pak písmeno. Trenažér proto sleduje, ve které půlce znaku jste, a nápověda se mění po každém úhozu.",
          image: { name: "vsemi-deseti-hacek", caption: "Na řadě je ó, svítí klávesa s čárkou." },
        },
        {
          title: "Zkratka, která zavře okno",
          text: "Při cvičení zkratek stačí sáhnout vedle a ⌘Q vám zavře prohlížeč i s trenažérem. Vznikla proto vlastní aplikace pro Mac, která tyhle zkratky předá trenažéru místo systému.",
          image: {
            name: "vsemi-deseti-ukoncit",
            caption: "⌘Q v trenažéru, okno přitom zůstane otevřené.",
          },
        },
      ],
    },
    "hospodsky-brawl": {
      role: "Návrh i vývoj",
      lead: "Rvačka z pohledu první osoby, ve které bráníte hospodu před vlnami opilců. Běží v prohlížeči a hraje ji parta kamarádů.",
      plain:
        "Do hospody chodí opilci a vy je házíte ven. Mezi vlnami si nakoupíte a po prohře začínáte znovu. Nic se neinstaluje, stačí otevřít prohlížeč.",
      technical:
        "Simulace v pevném kroku 60 Hz je oddělená od vykreslování v Three.js. Stav drží ECS, fyziku Rapier a nepřátelé se řídí sdíleným polem vzdáleností k hráči. Náhoda má seed, takže jde každý průběh zopakovat.",
      demo: {
        title: "Jak opilec najde cestu",
        text: "Kdyby si cestu kolem stolů hledal každý zvlášť, počítalo by se to samé pořád dokola. Hra proto jednou spočítá vzdálenost každého místa k hráči a všichni jdou tam, kde je číslo menší.",
        hint: "Klikněte do mapy, kam se chcete postavit.",
        labels: {
          show: "Ukázat vzdálenosti",
          hide: "Skrýt vzdálenosti",
          stand: "Postavit se sem",
          map: "Mapa hospody, hráč se ovládá šipkami",
        },
      },
      sections: [
        {
          title: "Hlasy bez předplatného",
          text: "Opilci i hospodský mluví nahlas a hlášek jsou stovky. ElevenLabs by na takové množství bylo placené, tak jsem hledal alternativu a našel XTTS. Je to model, který pro nekomerční projekty nic nestojí a běží přímo na mém počítači. Občas na konci věty blábolí, proto skript hlídá délku každé nahrávky a nepovedenou zkusí vytvořit znovu.",
          image: { name: "hospodsky-brawl-hlasy", caption: "I kuchař má co říct." },
        },
        {
          title: "Pokaždé stejná rvačka",
          text: "Pravidla hry jsou oddělená od obrazu. I náhoda se dá zopakovat, takže stejné začátky a stejné tahy skončí stejně. Chybu tak můžu přehrát znovu a hru testovat bez prohlížeče.",
        },
        {
          title: "Vyvážení hlídá robot",
          text: "Jestli je nové vylepšení moc silné, zjišťuje testovací hráč, který brání jedno místo proti pozdním vlnám. U jednoho vylepšení ukázal, že chrání víc, než mělo, a tak jsem jeho účinek snížil z 20 % na 10 %.",
          image: { name: "hospodsky-brawl-robot", caption: "Jeden proti plné hospodě." },
        },
      ],
    },
    "osobni-stranka": {
      role: "Návrh i vývoj",
      lead: "Web, na kterém právě jste. Než jsem s ním byl spokojený, prošel mnoha návrhy ve Figmě.",
      plain:
        "Web si pamatuje, jestli máte rozsvíceno, jakou barvu jste si vybrali a v jakém jazyce čtete. Funguje na počítači i na mobilu a česky i anglicky.",
      technical:
        "Next.js s App Routerem, TypeScript a Tailwind. Stránky se generují předem a texty obou jazyků leží v JSON mimo komponenty. Barva je jedna CSS proměnná. Uložená volba se nastaví ještě před prvním vykreslením, takže stránka neproblikne ve výchozích barvách.",
      sections: [
        {
          title: "Pořád tomu něco chybělo",
          text: "Ve Figmě vzniklo mnoho návrhů a pokaždé to vypadalo, že tomu něco chybí. Jednou neseděly rozestupy, jindy jsem nevěděl, co na stránku dát za obsah.",
          image: {
            name: "osobni-stranka-drive",
            caption: "Takhle web vypadal předtím.",
          },
        },
        {
          title: "Plus, které mění stránku",
          text: "Líbí se mi, jak je web modulární. Klikněte na plus v logu a celá stránka změní barvu, i s ikonou na kartě prohlížeče.",
          image: {
            name: "barevne-plus",
            caption: "Klikněte na některou barvu a web se do ní převlékne.",
          },
        },
        {
          title: "Hotovo? Kdo ví",
          text: "Teď už jsem s webem opravdu spokojený. Stránka ale může být vždycky lepší, takže kdo ví, jak bude vypadat příště.",
        },
      ],
    },
    "pixel-dread": {
      role: "Backend i web",
      lead: "Web k mobilní hře Pixel Dread s vlastní administrací a REST API. Vznikl jako součást mé maturitní práce.",
      plain:
        "Články, časté otázky i přehled aktualizací se píšou v administraci. Kvůli nové stránce tak nikdo nemusí sahat do kódu.",
      technical:
        "Backend v ASP.NET Core a Entity Frameworku, web i administrace v Reactu a TypeScriptu. Všechno mezi nimi jde přes REST API: příspěvky, jejich bloky, štítky, soubory i správci. Bloky mají společný abstraktní typ, takže se dá přidat další druh obsahu.",
      sections: [
        {
          title: "Stránka z bloků",
          text: "Blog, časté otázky i přehled aktualizací stojí na stejném základu. Příspěvek se skládá z textů, obrázků, odkazů a otázek s odpověďmi. Tady jsem řešil nejvíc problémů a kód se mi líbí dodnes.",
          image: { name: "pixel-dread-bloky", caption: "Část návrhu databáze: čtyři druhy bloků." },
        },
        {
          title: "Myslelo se i na sdílení",
          text: "Každý příspěvek má vlastní adresu, titulek, popis a obrázek, které se ukážou, když ho někdo pošle dál. Bylo to poprvé, co jsem řešil SEO.",
        },
        {
          title: "Proč ho nepředělám",
          text: "Vzhled je na něm to nejslabší, to dobré je uvnitř. Hodně jsem tehdy psal rukama a s umělou inteligencí teprve začínal. Dnes by byl mnohem hezčí a uměl by toho víc. Nechávám ho ale tak, jak je, protože chci, aby moje práce byla vidět i zpětně.",
          image: { name: "pixel-dread-hra", caption: "Galerie ze hry na webu Pixel Dread." },
        },
      ],
    },
  },
  en: {
    "vsemi-deseti": {
      role: "Design and development",
      lead: "A touch-typing trainer for the Czech keyboard on a Mac, including accented letters and keyboard shortcuts.",
      plain:
        "It teaches you to type without looking at the keys. For every character it shows which finger goes where, and it gives you more of the letters you keep getting wrong.",
      technical:
        "Plain JavaScript with no libraries and no build step. The typing rules, the exercise generator and the hints are separate modules that never touch the page, so they are tested directly in Node. The Mac app is a WebKit window written in Swift.",
      demo: {
        title: "Mistakes come back",
        text: "The practice text is put together from what you struggle with. Every letter has a weight that grows with each mistake. A single mistake doesn’t decide it though, otherwise the practice would swing from one extreme to another.",
        hint: "Click a letter as if you had just mistyped it.",
        labels: { weight: "weight", line: "Next line to type", reset: "Start over" },
      },
      sections: [
        {
          title: "One letter, two keystrokes",
          text: "On a Czech keyboard, a capital Ř or an ó takes two steps: first the accent, then the letter. The trainer keeps track of which half you are in, and the hint changes after every keystroke.",
          image: {
            name: "vsemi-deseti-hacek",
            caption: "The next letter is ó, the acute accent key is lit.",
          },
        },
        {
          title: "The shortcut that closes the window",
          text: "While practising shortcuts, one slip onto ⌘Q quits the browser and the trainer with it. That is why there is a Mac app that passes these shortcuts to the trainer instead of the system.",
          image: {
            name: "vsemi-deseti-ukoncit",
            caption: "⌘Q in the trainer, with the window staying open.",
          },
        },
      ],
    },
    "hospodsky-brawl": {
      role: "Design and development",
      lead: "A first-person brawl in which you defend a pub against waves of drunks. It runs in the browser and is played by a group of friends.",
      plain:
        "Drunks keep coming into the pub and you throw them out. You shop between waves, and when you lose, you start over. There is nothing to install, a browser is enough.",
      technical:
        "The simulation runs in a fixed 60 Hz step, separate from the Three.js rendering. State lives in an ECS, physics is Rapier and enemies follow a shared field of distances to the player. Randomness is seeded, so every run can be repeated.",
      demo: {
        title: "How a drunk finds the way",
        text: "If everyone searched for their own way around the tables, the same thing would be computed over and over. So the game computes the distance from every spot to the player once, and everyone simply walks to the smaller number.",
        hint: "Click the map to choose where to stand.",
        labels: {
          show: "Show distances",
          hide: "Hide distances",
          stand: "Stand here",
          map: "Map of the pub, move the player with arrow keys",
        },
      },
      sections: [
        {
          title: "Voices without a subscription",
          text: "The drunks and the innkeeper talk out loud, and there are hundreds of lines. ElevenLabs would be paid at that amount, so I looked for an alternative and found XTTS. It is a model that costs nothing for non-commercial projects and runs right on my computer. It sometimes babbles at the end of a sentence, so a script checks the length of every recording and tries a failed one again.",
          image: { name: "hospodsky-brawl-hlasy", caption: "The cook has something to say too." },
        },
        {
          title: "The same brawl every time",
          text: "The rules of the game are separate from the picture. Even randomness can be repeated, so the same start and the same moves end the same way. I can replay a bug and test the game without a browser.",
        },
        {
          title: "A robot checks the balance",
          text: "Whether a new upgrade is too strong is tested by an automated player who defends one spot against the late waves. For one upgrade it showed more protection than intended, so I cut the effect from 20% to 10%.",
          image: { name: "hospodsky-brawl-robot", caption: "One against a full pub." },
        },
      ],
    },
    "osobni-stranka": {
      role: "Design and development",
      lead: "The website you are on right now. It went through many Figma designs before I was happy with it.",
      plain:
        "The site remembers whether you have the light on, which color you picked and which language you read in. It works on a computer and on a phone, in Czech and in English.",
      technical:
        "Next.js with the App Router, TypeScript and Tailwind. Pages are generated ahead of time and the texts of both languages live in JSON, outside the components. The color is a single CSS variable. A saved choice is applied before the first paint, so the page never flashes in the default colors.",
      sections: [
        {
          title: "Something was always missing",
          text: "I made many designs in Figma and every time it looked like something was missing. Sometimes the spacing was off, sometimes I didn’t know what to put on the page.",
          image: {
            name: "osobni-stranka-drive",
            caption: "This is what the website used to look like.",
          },
        },
        {
          title: "A plus that changes the page",
          text: "I like how modular the site is. Click the plus in the logo and the whole page changes color, including the icon in the browser tab.",
          image: {
            name: "barevne-plus",
            caption: "Click a color and the website puts it on.",
          },
        },
        {
          title: "Finished? Who knows",
          text: "I am really happy with the site now. But a page can always be better, so who knows what it will look like next time.",
        },
      ],
    },
    "pixel-dread": {
      role: "Backend and website",
      lead: "A website for the mobile game Pixel Dread with its own admin and REST API. I built it as part of my graduation project.",
      plain:
        "Articles, frequently asked questions and the update log are all written in the admin. Nobody has to touch the code to add a new page.",
      technical:
        "The backend is ASP.NET Core with Entity Framework, the website and the admin are React and TypeScript. Everything between them goes through a REST API: posts, their blocks, tags, files and admins. Blocks share one abstract type, so another kind of content can be added.",
      sections: [
        {
          title: "Pages made of blocks",
          text: "The blog, the FAQ and the update log share the same foundation. A post is put together from texts, images, links and questions with answers. This is where I solved the most problems, and I still like the code today.",
          image: {
            name: "pixel-dread-bloky",
            caption: "Part of the database design: four kinds of blocks.",
          },
        },
        {
          title: "Ready for sharing",
          text: "Every post has its own address, title, description and image that show up when someone passes it on. It was the first time I worked on SEO.",
        },
        {
          title: "Why I am not redoing it",
          text: "The looks are its weakest part, the good part is inside. Back then I wrote a lot by hand and was only starting out with AI. Today it would look much better and do more. I am leaving it as it is though, because I want my work to be visible in hindsight too.",
          image: {
            name: "pixel-dread-hra",
            caption: "The game gallery on the Pixel Dread website.",
          },
        },
      ],
    },
  },
};

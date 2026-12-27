
/* =========================================
   HISAE OS — FINDER DATA
   Virtual file system
========================================= */

export const finderData = {
    home: {
        id: "home",
        name: "Hisae's MacBook",
        type: "folder",
        children: [
            {
                id: "desktop",
                name: "Desktop",
                type: "folder",
                modified: "Today",
                children: [
                    {
                        id: "welcome",
                        name: "Welcome.txt",
                        type: "file",
                        extension: "txt",
                        modified: "Today",
                        size: "2 KB",
                        content:  `
                        HISAE k̵̴̸̷i̸̵̷̴t̸̴̷̵a̷̸̴̵g̵̷̴̸a̸̵̷̴w̵̸̴̷a̸̵̴̷  born in shibuya - tokyo,, japanese,, libra,, infp,, content creator,, drop-out school girl,, mom hates her,, rich af,, a cute bitch,, ʚ₍ᐢ ›̥̥̥ ༝ ‹̥̥̥ ᐢ₎ɞ
                        `
                    },
                    {
                        id: "inspiration",
                        name: "Inspiration",
                        type: "folder",
                        modified: "Today",
                        children: []
                    }
                ]
            },
            {
                id: "documents",
                name: "Documents",
                type: "folder",
                modified: "Yesterday",
                children: [
                    {
                        id: "diary",
                        name: "Personal Diary",
                        type: "folder",
                        modified: "Yesterday",
                        children: [
                            {
                                id: "diary-entry",
                                name: "Dear Nagisa.txt",
                                type: "file",
                                extension: "txt",
                                modified: "Today",
                                size: "1 KB",
                                content: `
                                𝐈 𝐭𝐡𝐨𝐮𝐠𝐡𝐭 𝐈 𝐠𝐨𝐭 𝐫𝐢𝐝 𝐨𝐟 𝐭𝐡𝐞 𝐯𝐨𝐢𝐜𝐞 , 𝐛𝐮𝐭 𝐬𝐡𝐞'𝐬 𝐬𝐭𝐢𝐥𝐥 𝐭𝐡𝐞𝐫𝐞.

                                    Au final, c’est plutôt ironique la vie que Nagisa a mené jusqu’ici. Elle a grandit trop vite, elle a perdu tout trop vite. Presque une coquille vide, elle a toujours vécu dans l’ombre de son frère, dans une famille qui ne voulait pas vraiment d’elle.
                                    Son père quitte le foyer quand elle a sept ans. Elle était pourtant une fille à papa, son géniteur représentait ce qu’elle avait de plus précieux. 
                                    Et elle apprends la raison de son départ. La maladie du cancer des os. Et il n'allait pas y survivre. 
                                    Il meurt quelques semaines après son départ soudain. Aucun appel de grand-mère, aucune invitation à venir à ses obsèques. C'est comme si sa famille l'avait abandonnée une seconde fois.
                                    Il ne reste que mère. Une femme dont la seule envie est d’accumuler de l’argent. 
                                    Alors elle use d’abord de son propre corps avant de voir une occasion sur sa seule fille. On n’y verra que du feu.

                                    Et tout commence par une simple photo vendue pour 18 000 yens à un homme sur le net. 
                                    Puis vient les hommes qui visitent Nagisa à la maison. 
                                    Au début, c’est gentil, ils demandent que des caresses. 
                                    Mais, elle finit par passer la dizaine d’années, et les voilà plus insistant. 
                                    Il était rouge vif le drap le jour où ça arriva. 
                                    Elle a crié, elle a pleuré, elle a fini par perdre sa voix. 
                                    Six ans, six ans que ce calvaire dure, plusieurs fois par jour, plusieurs hommes par jour, elle est devenue une machine à argent. 
                                    Elle ne sourit plus, elle ne rigole plus, la vie s’est peu à peu éteinte dans ses yeux.

                                    Elle atteint ses quatorze ans et elle rêve de fuir. 
                                    Elle s’informe afin de trouver un travail. 
                                    Qui n’engagerait pas une aussi jolie fille même si elle n’a pas encore l’âge légal de travailler. 
                                    Cela échoue. Elle finit le collège et finit par trouver un travail à ses quinze ans. 
                                    Discrètement, elle se crée sa petite réserve d’argent. 
                                    Son objectif ? Quitter le foyer à ses dix-sept ans. 
                                    Elle a arrêté l’école et elle travaille lorsque sa mère ne l’observe pas ou ne l’utilise pas. 
                                    Elle a moins d’autorité sur l’adolescente malgré une certaine influence négative. 
                                    Elle sera toujours un échec aux yeux de sa mère.

                                    13 octobre 2020 sonne la fin de son calvaire, elle quitte le foyer familial pour aller 
                                    au Danemark avant de retrouver son grand frère en Corée du Sud. 
                                    Elle brûle son enfance et se renomme Hisae. 
                                    Méfiante mais crédule, elle tombera amoureuse quatre fois avant de comprendre qu’elle ne trouvera jamais cette personne pouvant apaiser tout ce qu’elle garde caché en elle.

                                `
                                
                            }
                        ]
                    },
                    {
                        id: "projects",
                        name: "Creative Projects",
                        type: "folder",
                        modified: "Today",
                        children: []
                    },
                    {
                        id: "cv",
                        name: "CV.pdf",
                        type: "file",
                        extension: "pdf",
                        modified: "Yesterday",
                        size: "245 KB"
                    }
                ]
            },
            {
                id: "downloads",
                name: "Downloads",
                type: "folder",
                modified: "Today",
                children: []
            },
            {
                id: "pictures",
                name: "Pictures",
                type: "folder",
                modified: "Yesterday",
                children: [
                    {
                        id: "daily-life",
                        name: "Daily Life",
                        type: "folder",
                        modified: "Today",
                        children: [
                            {
                                id: "daily-001",
                                name: "",
                                type: "file",
                                extension: "jpg",
                                category: "image",
                                modified: "December 18, 2026",
                                size: "2.4 MB",
                                src: "/assets/images/finder/dailyLife/hisae_2.jpg",
                                alt: "A quiet morning at home",
                                caption: "A slow morning ♡"
                            },
                            {
                                id: "daily-002",
                                name: "",
                                type: "file",
                                extension: "jpg",
                                category: "image",
                                modified: "December 16, 2026",
                                size: "1.9 MB",
                                src: "/assets/images/finder/dailyLife/hisae_3.jpg",
                                alt: "Coffee on a table",
                                caption: "Coffee break"
                            }
                        ]
                    },
                    {
                        id: "photoshoots",
                        name: "Photoshoots",
                        type: "folder",
                        modified: "Yesterday",
                        children: [
                            {
                                id: "shoot-001",
                                name: "",
                                type: "file",
                                extension: "jpg",
                                category: "image",
                                modified: "December 12, 2026",
                                size: "3.1 MB",
                                src: "/assets/images/finder/photoshoots/hisae_7.jpg",
                                alt: "Studio fashion portrait",
                                caption: "Studio shoot — December"
                            },
                            {
                                id:"shoot-002",
                                name: "",
                                type: "file",
                                extension: "jpg",
                                category: "image",
                                modified: "December 10, 2026",
                                size: "2.8 MB",
                                src: "/assets/images/finder/photoshoots/hisae_8.jpg",
                                alt: "Studio fashion portrait",
                                caption: "Studio shoot — July"
                            }
                        ]
                    },
                    {
                        id: "friends",
                        name: "Friends",
                        type: "folder",
                        modified: "Last week",
                        children: []
                    },
                    {
                        id: "memories",
                        name: "Memories",
                        type: "folder",
                        modified: "Last month",
                        children: []
                    }
                ]
            },
            {
                id: "music",
                name: "Music",
                type: "folder",
                modified: "Today",
                children: [
                    {
                        id: "playlist",
                        name: "My Playlist",
                        type: "folder",
                        modified: "Today",
                        children: []
                    }
                ]
            }
        ]
    }
};

export const finderFavorites = [
    { id: "home", name: "Home", icon: "⌂" },
    { id: "desktop", name: "Desktop", icon: "▧" },
    { id: "documents", name: "Documents", icon: "▤" },
    { id: "downloads", name: "Downloads", icon: "↓" },
    { id: "pictures", name: "Pictures", icon: "♡" },
    { id: "music", name: "Music", icon: "♫" }
];

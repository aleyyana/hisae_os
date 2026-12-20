
export const mailFolders = [
    { id: "inbox", name: "Inbox", icon: "⌂" },
    { id: "starred", name: "Starred", icon: "☆" },
    { id: "sent", name: "Sent", icon: "↗" },
    { id: "drafts", name: "Drafts", icon: "✎" },
    { id: "archive", name: "Archive", icon: "▣" },
    { id: "spam", name: "Spam", icon: "⊘" },
    { id: "trash", name: "Trash", icon: "♲" }
];

export const emails = [
    {
        id: "mail-001",
        folder: "inbox",
        sender: "Daniel Park",
        senderEmail: "daniel@studio-management.kr",
        recipient: "hisae.kitagawa@gmail.com",
        subject: "January campaign — final brief",
        preview: "Hi Hisae! I've attached the final campaign brief...",
        date: "2026-12-19",
        time: "15:42",
        unread: true,
        starred: true,
        attachments: [
            { name: "January_Campaign_Brief.pdf", size: "2.4 MB", type: "pdf" },
            { name: "Visual_References.zip", size: "8.1 MB", type: "zip" }
        ],
        body: `
            <p>Hi Hisae,</p>
            <p>I've just received the final brief for the January campaign. Everything has been approved on the brand's side.</p>
            <p>They're looking for:</p>
            <ul>
                <li>One YouTube integration</li>
                <li>Two Instagram stories</li>
                <li>One short-form video</li>
            </ul>
            <p>Could you have a look at the attached documents and let me know if everything looks good?</p>
            <p>The first draft will be due on January 8th.</p>
            <p>Best,<br>Daniel</p>
        `
    },
    {
        id: "mail-002",
        folder: "inbox",
        sender: "Yuna Kim",
        senderEmail: "yuna.kim@gmail.com",
        recipient: "hisae.kitagawa@gmail.com",
        subject: "photos from yesterday ♡",
        preview: "I finally sent you the pictures haha",
        date: "2026-12-19",
        time: "12:18",
        unread: true,
        starred: false,
        attachments: [
            { name: "IMG_2048.jpg", size: "3.2 MB", type: "image" },
            { name: "IMG_2051.jpg", size: "2.8 MB", type: "image" }
        ],
        body: `
            <p>HISAAAAE</p>
            <p>I finally sent you the pictures haha.</p>
            <p>The ones outside the café are my favourites. You look so pretty in them!!</p>
            <p>Also, we need to go back when it snows. It would be so cute.</p>
            <p>Love you ♡<br>Yuna</p>
        `
    },
    {
        id: "mail-003",
        folder: "inbox",
        sender: "Olive Young Global",
        senderEmail: "partnership@oliveyoung.com",
        recipient: "hisae.kitagawa@gmail.com",
        subject: "Partnership opportunity",
        preview: "We would love to discuss a potential collaboration...",
        date: "2026-12-18",
        time: "10:06",
        unread: false,
        starred: true,
        attachments: [],
        body: `
            <p>Dear Hisae,</p>
            <p>We hope this email finds you well.</p>
            <p>Our team has been following your beauty and lifestyle content, and we would love to discuss a potential collaboration for our upcoming winter beauty campaign.</p>
            <p>If you are interested, please let us know your availability and current media kit.</p>
            <p>Kind regards,<br>Partnership Team<br>Olive Young Global</p>
        `
    },
    {
        id: "mail-004",
        folder: "inbox",
        sender: "Mom",
        senderEmail: "unknown.sender@gmail.com",
        recipient: "hisae.kitagawa@gmail.com",
        subject: "Can we talk?",
        preview: "I know it's been a long time...",
        date: "2026-11-29",
        time: "08:34",
        unread: false,
        starred: false,
        attachments: [],
        body: `
            <p>Hisae,</p>
            <p>I know it's been a long time.</p>
            <p>I don't really know how to start this conversation, but I would like us to talk. There are things that I think we should discuss.</p>
            <p>Please let me know if you receive this.</p>
            <p>Mom</p>
        `
    },
    {
        id: "mail-005",
        folder: "inbox",
        sender: "Studio Lumière",
        senderEmail: "hello@studiolumiere.kr",
        recipient: "hisae.kitagawa@gmail.com",
        subject: "Photoshoot confirmation — December 21",
        preview: "Your booking is confirmed for Monday...",
        date: "2026-12-17",
        time: "16:20",
        unread: false,
        starred: false,
        attachments: [],
        body: `
            <p>Hello Hisae,</p>
            <p>This is a confirmation of your upcoming studio booking.</p>
            <p><strong>Date:</strong> December 21, 2026<br>
            <strong>Time:</strong> 14:00 – 17:00<br>
            <strong>Location:</strong> Studio Lumière, Seoul</p>
            <p>Please arrive 15 minutes before your scheduled session.</p>
            <p>We look forward to seeing you!</p>
            <p>Studio Lumière Team</p>
        `
    },
    {
        id: "mail-006",
        folder: "sent",
        sender: "Hisae Kitagawa",
        senderEmail: "hisae.kitagawa@gmail.com",
        recipient: "daniel@studio-management.kr",
        subject: "Re: January campaign — final brief",
        preview: "Everything looks good to me, thank you!",
        date: "2026-12-19",
        time: "16:03",
        unread: false,
        starred: false,
        attachments: [],
        body: `
            <p>Hi Daniel,</p>
            <p>Everything looks good to me, thank you!</p>
            <p>I'll go through the references this weekend and start preparing some ideas for the first draft.</p>
            <p>Have a lovely evening ♡</p>
            <p>Hisae</p>
        `
    },
    {
        id: "mail-007",
        folder: "sent",
        sender: "Hisae Kitagawa",
        senderEmail: "hisae.kitagawa@gmail.com",
        recipient: "partnership@oliveyoung.com",
        subject: "Re: Partnership opportunity",
        preview: "Thank you so much for reaching out...",
        date: "2026-12-18",
        time: "11:32",
        unread: false,
        starred: false,
        attachments: [],
        body: `
            <p>Hello,</p>
            <p>Thank you so much for reaching out! I'd definitely be interested in hearing more about the campaign.</p>
            <p>I've attached my latest media kit for your reference.</p>
            <p>Looking forward to hearing from you.</p>
            <p>Best wishes,<br>Hisae</p>
        `
    },
    {
        id: "mail-008",
        folder: "drafts",
        sender: "Hisae Kitagawa",
        senderEmail: "hisae.kitagawa@gmail.com",
        recipient: "mom@example.com",
        subject: "Re:",
        preview: "I don't think there's anything left to say...",
        date: "2026-11-30",
        time: "23:16",
        unread: false,
        starred: false,
        attachments: [],
        body: `
            <p>I don't think there's anything left to say.</p>
            <p>I've spent a long time trying to understand things, and I don't know if I can do that anymore.</p>
        `
    },
    {
        id: "mail-009",
        folder: "archive",
        sender: "Maison de Fleur",
        senderEmail: "press@maisondefleur.jp",
        recipient: "hisae.kitagawa@gmail.com",
        subject: "Thank you for attending our event",
        preview: "It was a pleasure having you with us...",
        date: "2026-10-28",
        time: "09:12",
        unread: false,
        starred: false,
        attachments: [],
        body: `
            <p>Dear Hisae,</p>
            <p>It was a pleasure having you with us at our latest event.</p>
            <p>We hope you enjoyed the collection preview and had a wonderful evening.</p>
            <p>Thank you again for joining us.</p>
            <p>Maison de Fleur PR Team</p>
        `
    },
    {
        id: "mail-010",
        folder: "spam",
        sender: "Account Security",
        senderEmail: "security-alert@unknown-mail.net",
        recipient: "hisae.kitagawa@gmail.com",
        subject: "Unusual sign-in attempt",
        preview: "We detected an unusual sign-in attempt...",
        date: "2026-12-14",
        time: "02:18",
        unread: false,
        starred: false,
        attachments: [],
        body: `
            <p>Hello,</p>
            <p>We detected an unusual sign-in attempt on your account.</p>
            <p>This is a fictional example of a suspicious message in Hisae's mailbox.</p>
        `
    }
];

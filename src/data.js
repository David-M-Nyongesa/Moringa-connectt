const feeds = [
    {
        id: 1,
        content: "This is my first auto mobile, the black mamber",
        image: "bicyle.jpg",
        likes: 300,
        liked:false,
        user: {name:"njmwas", tag:"CEO Skillful Technologies"},
        comments: [
            {
                user: "commenter 1",
                message: ""
            },
        ]
    },

    {
        id: 2,
        content: "This was a great shot from our player",
        image: "worldcup.jpg",
        likes: 1000,
        liked:false,
        user: {name: "barclay", tag: "CEO Skillful Technologies"},
        comments: [
            {
                user: "commenter 1",
                message: ""
            },
        ]
    },

    {
        id: 3,
        content: "The day Maradona retired and Messi took it up",
        image: "footbal.jpg",
        likes: 500,
        liked:false,
        user: {name: "Telvin", tag: "CEO Skillful Technologies"},
        comments: [
            {
                user: "commenter 1",
                message: ""
            },
        ]
    }
];

export { feeds };
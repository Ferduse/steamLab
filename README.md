# STEAM Gallery

A playable online gallery of games, stories and art made by members in the BCNY STEAM Lab. Visitors can browse projects by age group and press play to run a member's Scratch game or p5.js sketch right on the page.

[View](https://steam-lab-gules.vercel.app/)

![Screenshot of the STEAM Gallery](docs/homepage.png)

## Why I built it

I'm a STEAM Lab instructor at BCNY, where I design and teach weekly STEAM classes (robotics, 3D printing, coding and fabrication) for students in grades 2 to 12. My members make some great things in Scratch and p5.js, but those projects usually end up scattered across separate accounts and links that nobody outside the STEAM makerspace ever sees.

I built this gallery to give their work one home: a single page that families, staff and the students themselves can open to play each other's projects. 

## Features

- **Filter by age group:** tabs for All, Explorers, Juniors and Teens show only the projects from that group.
- **Grouped by tool:** projects are split into Scratch and p5.js sections, each with a project count.
- **Play in the page:** the play button opens a popup player that runs the project in an embedded frame. You can close it with the × button, the Esc key, or by clicking outside it, and the project stops when the popup closes.
- **Automatic Scratch thumbnails:** a Scratch project only needs its link. The app works out the project ID and fetches its preview image from Scratch.
- **Accessible basics:** a readable typeface (Atkinson Hyperlegible), labelled buttons for screen readers, and a native `dialog` element for the popup, which handles keyboard focus.

## Tech stack

- **React**
- **TypeScript**
- **Plain CSS** 
- **Scratch** and the **p5.js web editor** for the embedded member projects

## How it works

```
src/
├── main.tsx              Starts the app and puts <App /> on the page
├── App.tsx               The page: header, filter tabs, sections, popup
├── App.css               All styles (colours, grid, cards, popup)
├── types.ts              What a project looks like, and the group names
├── data/projects.ts      The list of projects shown in the gallery
├── assets/               Thumbnail images for p5.js sketches
├── components/
│   ├── ProjectCard.tsx   One card: thumbnail, play button, title, author
│   └── Player.tsx        The popup player
└── lib/
    ├── project.ts        Picks the right helper for Scratch or p5
    ├── scratch.ts        Scratch link: project ID, thumbnail and embed URLs
    └── p5.ts             p5 editor link: embeddable "full" URL

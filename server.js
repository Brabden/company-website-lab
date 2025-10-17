//Importing Express
const express = require('express');
// Create an express app
const app = express()
const morgan = require('morgan');
app.use(morgan('dev'));
app.set('view engine', 'ejs');

const DATA = {
  staff: [
    {
      id: 1,
      name: 'Joe Ramirez',
      position: 'Project Manager',
      email: 'joe.ramirez@example.com',
      phone: '555-312-0142',
      summary: `Joe is the human calendar who herds cats, concrete trucks, and clients with the same calm smile. Legend says his backpack contains a weather app that owes him favors, three backup clipboards, and a highlighter named Destiny. He once scheduled a downpour to hit precisely as we finished installing permeable pavers—purely to flex the drainage. Joe’s back story: former line cook who fell in love with mise en place and applied it to construction. What he offers you: crystal-clear timelines, friendly daily updates with photos, change-order translation into plain English, and the serene confidence that yes, your patio will be ready before the barbecue invites go out.`
    },
    {
      id: 2,
      name: 'Mia Park',
      position: 'Lead Designer',
      email: 'mia.park@example.com',
      phone: '555-773-0198',
      summary: `Mia designs outdoor spaces the way a composer writes symphonies—except her instruments are shade, stone, and plants that refuse to be dramatic in July. She carries a ring of color swatches like secret agent badges and can identify a paver texture by sound alone. Back story: childhood spent rearranging garden gnomes into stronger visual hierarchies, which led to a degree in landscape design and a minor in “telling you gently that a 12-foot dragon fountain might not fit the mood.” What she offers you: 3D concepts you’ll actually understand, plant combos that thrive together, lighting plans that make evenings magical, and layouts that turn “awkward side yard” into “wow, is this a private café?”.`
    },
    {
      id: 3,
      name: 'Devon Carter',
      position: 'Site Supervisor',
      email: 'devon.carter@example.com',
      phone: '555-872-0107',
      summary: `Devon is the crew’s North Star and the laser level’s best friend. He can spot a crooked edging stone from the next zip code and has a sixth sense for where the wheelbarrow wants to tip. Back story: former park ranger who swapped trails for trenches but kept the safety vest and the ability to charm raccoons away from fresh mortar. On site he runs a tight ship: tidy staging, friendly neighbors, and tools that mysteriously return to their home base. What he offers you: predictable start times, a clean jobsite you’re not afraid to walk through, spotless punch-lists, and that rare magic where the noisy parts happen when you’re conveniently at work or bingeing your show.`
    },
    {
      id: 4,
      name: 'Priya Nair',
      position: 'Estimator',
      email: 'priya.nair@example.com',
      phone: '555-312-0175',
      summary: `Priya can price a project down to the last pebble and still leave room for a celebratory lemonade. Her spreadsheets are so organized they once received a standing ovation from accounting. Back story: mathlete turned construction whisperer who discovered that takeoffs are just puzzles with more gravel. She reads plans like novels and circles plot twists before they happen. What she offers you: transparent, line-by-line estimates, scope options that match your priorities, value-engineering that doesn’t look cheap, and early warnings about anything that might nudge the budget—delivered with calm solutions so you can say “yes” without fear of surprise sequels.`
    },
    {
      id: 5,
      name: 'Lucas Nguyen',
      position: 'Senior Mason',
      email: 'lucas.nguyen@example.com',
      phone: '555-773-0134',
      summary: `Lucas lays pavers with the precision of a watchmaker and the chill of a Sunday morning DJ. His joints are straighter than your favorite spreadsheet columns and his cuts land so clean the saw blushes. Back story: apprenticed under a brick legend who taught him the sacred arts of herringbone, running bond, and not stepping in wet concrete (he teaches the crew’s shoes this lesson daily). Lucas carries a trowel that has seen things and a level that refuses to lie. What he offers you: surfaces that drain, patterns that sing, steps that feel inevitable, and stonework that quietly boosts your property value while your neighbors pretend not to stare.`
    },
    {
      id: 6,
      name: 'Sofia Alvarez',
      position: 'Apprentice',
      email: 'sofia.alvarez@example.com',
      phone: '555-872-0159',
      summary: `Sofia is our enthusiasm engine and detail detective. She can fetch the exact right bit before you finish saying “Torx” and has a personal mission to keep every bubble centered. Back story: weekend woodworker who joined the crew after building a picnic table that required a building permit (long story, very sturdy). She documents progress like a nature photographer—expect glorious before-and-afters—and keeps the site humming with “I got it!” energy. What she offers you: sharp eyes that catch tiny misalignments, perfectly swept walkways, labeled leftovers for future touch-ups, and a cheer squad vibe that makes construction feel less like chaos and more like a makeover show you’re winning.`
    }
  ]
};

const pastWork = [
    {
        id: 1,
        title: 'The Great Rebrandini',
        client: 'Prestidigitation, Inc.',
        summary: 'Pulled a new logo out of a hat and made the old one disappear—no rabbits were harmed.',
    },
    {
        id: 2,
        title: 'Operation: Infinite Scroll',
        client: 'No Bottom Webzine',
        summary: 'Built a homepage so long the interns packed snacks. Engagement went up, ankles went down.',
    },
    {
        id: 3,
        title: '404? More Like 4-Sure',
        client: 'Lost & Found Logistics',
        summary: 'Turned error pages into mini-quizzes. Users got answers, we got laughs, servers got naps.',
    },
    {
        id: 4,
        title: 'Brand Guidelines, Wild Ride',
        client: 'Unruly Noodles Co.',
        summary: 'Tamed spaghetti branding into linguine lines. Sauce levels: controlled chaos.',
    },
    {
        id: 5,
        title: 'Return of the Click-Through',
        client: 'Mysterious Box Subscriptions',
        summary: 'Wrote CTAs so persuasive even we subscribed. Twice. We still don’t know what’s in the box.',
    },
    {
        id: 6,
        title: 'Cache Me If You Can',
        client: 'Speedy Peaches Produce',
        summary: 'Optimized load times until the peaches arrived before the page did. Juicy metrics ensued.',
    },
    {
        id: 7,
        title: 'The Accessibility Glow-Up',
        client: 'Midnight Owl Bookshop',
        summary: 'Gave ARIA a standing ovation and contrast a gym membership. Everyone could read everything.',
    },
    {
        id: 8,
        title: 'Email Odyssey: A/B-Quest',
        client: 'Galactic Travel Agency',
        summary: 'Tested subject lines across the cosmos. “Free Snacks on Mars?” won by a moonshot.',
    },
    {
        id: 9,
        title: 'SEO? S-E-Whoa',
        client: 'Whisker Wax Museum',
        summary: 'From page 9 to page 1 for “historic cat mustaches.” Purrformance exceeded expectations.',
    },
    {
        id: 10,
        title: 'The Pixel Peace Treaty',
        client: 'Left vs. Right Alignment League',
        summary: 'Negotiated a truce: centered headers, left-aligned body. White space provided security.',
    },
    {
        id: 11,
        title: 'Microcopy, Mega Impact',
        client: 'Button Feelings™',
        summary: 'Changed “Submit” to “Make Magic.” Conversions soared; wand sales inexplicably spiked.',
    },
    {
        id: 12,
        title: 'Dark Mode at Dawn',
        client: 'Early Bird Night Owls',
        summary: 'Launched a theme so cozy the sun hit snooze. Retinas rejoiced, bounce rates napped.',
    },
    {
        id: 13,
        title: 'Form Fields of Dreams',
        client: 'Bureau of Overthinking',
        summary: 'Reduced a 27-field form to 6. Users wept politely and actually finished it.',
    },
    {
        id: 14,
        title: 'The Great Migration Station',
        client: 'Grandma’s GIF Emporium',
        summary: 'Moved 10,000 dancing hamsters to a new CDN. Zero casualties, 100% groove retention.',
    },
    {
        id: 15,
        title: 'Analytics, But Make It Fashion',
        client: 'Runway of Numbers',
        summary: 'Styled dashboards with runway-ready charts. KPIs strutted; stakeholders applauded.',
    },
];

const LINKS = [
    {
        id: 1,
        title: 'The Useless Web',
        address: 'https://theuselessweb.com',
    },
    {
        id: 2,
        title: 'Bouncing Cats',
        address: 'https://cat-bounce.com',
    },
    {
        id: 3,
        title: 'Sus',
        address: 'https://hackertyper.net',
    }
]

//Home
app.get('/', (req, res) => {
    res.render('home.ejs')
});
//Contact
app.get('/contact', (req, res) => {
    res.render('contact.ejs');
});
//Staff
app.get('/staff', (req, res) => {
    res.render('staff/staff.ejs', {
        staff: DATA.staff
    })
});
//Staff Details
app.get('/staff/:name', (req, res) => {
    const index = Number(req.params.name);
    const employee = DATA.staff[req.params.name]
    res.render('staff/staffdetails', { employee });
})
//History
app.get('/history', (req, res) => {
    res.render('history');
});
//Past Work
app.get('/pastwork', (req, res) => {
    res.render('pastwork', {
        pastwork: pastWork
    })
});
//External
app.get('/external', (req, res) => {
    res.render('external', {
        links: LINKS
    });
});


// Listen for requests on port 3000
app.listen(3000, () => {
  console.log('Listening on port 3000')
})

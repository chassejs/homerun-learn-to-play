/* ===================================================================
   Homerun Learn to Play — changelog.js
   Single source of truth for the What's-New modal and changelog.html.
   CHANGELOG.md is a hand-maintained mirror that must be updated
   alongside this array.
   =================================================================== */

window.HRL_CHANGELOG = (function () {
  'use strict';

  return [
    {
      version: '1.6',
      date: '2026-12-28',
      type: 'minor',
      title: 'Easier glossary, dialogs, and small-screen reading',
      highlights: [
        'Glossary letters are large enough to tap, and a search with no matches still shows a clear empty state.',
        'Feedback stars are darker so they stay visible on a white form.',
        'Feedback, glossary, and What\'s-new dialogs keep keyboard focus inside until you close them.',
        'Timers, scores, and progress counts use even-width digits so they do not jump as the numbers change.',
        'Status messages sit below the top bar, and pages leave room so the last lines of a lesson stay readable.',
        'Skipping placement now returns you to Home instead of leaving the quiz on screen.',
        'Diagram hotspots stay large enough to tap on a phone and tablet, and lesson terms have a full-size tap area.',
        'Admin headings no longer keep a red focus box after the screen opens.'
      ]
    },
    {
      version: '1.5',
      date: '2026-12-27',
      type: 'minor',
      title: 'Clearer answers for screen readers',
      highlights: [
        'Screen readers now announce quiz answers as buttons, so it is clear they can be chosen.',
        'The red box around page titles is gone.'
      ]
    },
    {
      version: '1.4',
      date: '2026-11-02',
      type: 'minor',
      title: 'Admin queue and a last-updated date',
      highlights: [
        'Admin, in the footer, is where you review feedback sent from this browser. You can mark a comment in review or resolved. The email to the club still opens as before.',
        'Sign-in starts as username admin, password admin. You can add other admins and set a new password for anyone on the list. Passwords are stored as a hash on this browser.',
        'The footer now shows the date this version was last updated, next to the version number.'
      ]
    },
    {
      version: '1.3',
      date: '2026-08-20',
      type: 'minor',
      title: 'Faster chapter loading',
      highlights: [
        'Chapter photographs load about three times faster, especially on a phone or a slow connection. They looked the same as before — the files were simply far larger than the space they are shown in.'
      ]
    },
    {
      version: '1.2',
      date: '2026-08-20',
      type: 'minor',
      title: 'Photography for every tier',
      highlights: [
        'Each of the six tiers now opens with its own photograph — an empty diamond at first light for Rookie, a dusk grandstand for Pro Mind — instead of a drawn placeholder.',
        'Updates now reach you reliably. The app was able to keep serving a previously saved copy of itself after a new version shipped; it no longer can.'
      ],
      fixes: [
        'The illustrated banners remain as a fallback, so a chapter still opens correctly if an image cannot load.'
      ]
    },
    {
      version: '1.1',
      date: '2026-08-20',
      type: 'minor',
      title: 'Version tracking and one-tap feedback',
      highlights: [
        'A feedback button now sits in the corner of every screen, so you can report a wrong answer or a confusing lesson without leaving the page you are on.',
        'The feedback form knows where you were — it pre-fills the screen you came from, and names the chapter when you are reading one.',
        'The app now checks for a newer version when you open it and after it has been sitting in the background, and offers to reload.',
        'A new version tells you what changed the first time you open it, and the full history stays available under Version history.'
      ],
      fixes: [
        'Reports now carry the exact build you were running, so a problem can be traced to the version that had it.'
      ]
    },
    {
      version: '1.0',
      date: '2026-08-19',
      type: 'major',
      title: 'First release — Homerun Learn to Play',
      highlights: [
        'A short placement quiz recommends a starting tier. Skip it to begin at Rookie; every chapter stays unlocked.',
        'Twenty-four chapters across six tiers — Rookie, Sandlot, Diamond, Select, Elite, and Pro Mind.',
        'A 300+ question bank behind chapter quizzes. Pass at 75%; your best score is kept, and you can retake.',
        'Missed questions feed a spaced-repetition review deck on a 1 / 3 / 7 / 16 / 35 day schedule.',
        'A 20-question adaptive Baseball IQ test scored on a 40–160 BBIQ scale, with bands from Rookie to Pro Mind.',
        'A programmatic SVG diagram library and sixteen interactive widgets — mouse, touch, and keyboard.',
        'Works offline after the first load. Progress lives in this browser only, with export/import backup.'
      ]
    }
  ];
}());

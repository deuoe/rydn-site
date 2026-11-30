/**
 * Real Instagram posts from @rydn.ca, fetched from the Instagram Graph API
 * on Nov 30, 2026. Images are stored locally under
 * src/assets/images/instagram/ so the feed never depends on expiring
 * Instagram CDN links. To refresh the feed, fetch the latest posts with
 * the instagram-graph connector and replace the images and entries here.
 */

import studyWrong from "../assets/images/instagram/18358982974271229.jpg"
import medicinePath from "../assets/images/instagram/17912942349566611.jpg"
import medicineDream from "../assets/images/instagram/17910178575667390.jpg"
import notAlone from "../assets/images/instagram/18024616670953249.jpg"
import medicineAbroad from "../assets/images/instagram/18354363253265314.jpg"
import examSeason from "../assets/images/instagram/18453934609135733.jpg"

export type InstagramPost = {
  id: string
  mediaType: "IMAGE" | "CAROUSEL_ALBUM" | "VIDEO"
  image: string
  permalink: string
  timestamp: string
  title: string
  caption: string
}

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: "18358982974271229",
    mediaType: "CAROUSEL_ALBUM",
    image: studyWrong,
    permalink: "https://www.instagram.com/p/DgAyiL9j2y_/",
    timestamp: "2026-11-21T17:40:56+0000",
    title: "Most students study wrong",
    caption:
      "Most students study wrong, rereading notes feels productive, but it barely sticks. Here's what actually works: test yourself, space it out, teach it to someone, short focused blocks, sleep on it. Save this for exam season. Stuck on a subject? DM us MENTOR for a free 1-on-1 session. rydn.ca #StudyTips #HighSchool #Students #StudySmarter #RYDN #FreeMentorship",
  },
  {
    id: "17912942349566611",
    mediaType: "CAROUSEL_ALBUM",
    image: medicinePath,
    permalink: "https://www.instagram.com/p/Df-QNpdE_Nm/",
    timestamp: "2026-11-20T18:02:33+0000",
    title: "Your path to medicine in Italy, step by step",
    caption:
      "Your path to medicine in Italy, step by step. 🇮🇹🩺\n\nSwipe through the 8 steps, from choosing your university to your first day of class.\n\nAnd remember: you don't have to walk it alone. RYDN mentors guide you 1-on-1, for free, at every step.\n\nDM us \"MEDICINE\" to book a free advising session, or visit rydn.ca.\n\n#StudyMedicine #MedicineInItaly #IMAT #RYDN #FreeMentorship #StudyAbroad #FutureDoctor #MedStudent",
  },
  {
    id: "17910178575667390",
    mediaType: "VIDEO",
    image: medicineDream,
    permalink: "https://www.instagram.com/reel/Df-P0NXE_CX/",
    timestamp: "2026-11-20T17:59:12+0000",
    title: "Your dream of studying medicine in Italy starts here",
    caption:
      "Your dream of studying medicine in Italy starts here. 🇮🇹🩺\n\nEnglish-taught medicine at public universities, affordable tuition, and a clear path through the IMAT, and RYDN guides you through it all, for free.\n\nDM us \"MEDICINE\" to book a free advising session, or visit rydn.ca.\n\n#StudyMedicine #MedicineInItaly #IMAT #RYDN #FreeMentorship #StudyAbroad #FutureDoctor",
  },
  {
    id: "18024616670953249",
    mediaType: "IMAGE",
    image: notAlone,
    permalink: "https://www.instagram.com/p/Df-D8UFE1vj/",
    timestamp: "2026-11-20T16:15:21+0000",
    title: "You don't have to figure it out alone",
    caption:
      "You don't have to figure it out alone. 🤝\n\nRYDN's mentors are students and young professionals just a step ahead, people who've been where you are and want to help you get where you're going.\n\nFree 1-on-1 mentorship. Real advice, practical strategies, and someone in your corner.\n\nDM us \"MENTOR\" to book a free session, or visit rydn.ca.\n\n#RYDN #FreeMentorship #YouthMentorship #Students #StudyAbroad #FutureLeaders",
  },
  {
    id: "18354363253265314",
    mediaType: "IMAGE",
    image: medicineAbroad,
    permalink: "https://www.instagram.com/p/Df-Ds3tkyFX/",
    timestamp: "2026-11-20T16:13:15+0000",
    title: "Thinking about studying medicine abroad?",
    caption:
      "Thinking about studying medicine abroad? 🇮🇹\n\nItaly offers English-taught medicine degrees at public universities, affordable tuition and a clear path through the IMAT.\n\nAt RYDN, we help you navigate it all, for free. From choosing the right university to IMAT prep and your application, our mentors guide you 1-on-1.\n\nDM us \"MEDICINE\" to book a free advising session, or visit rydn.ca.\n\n#StudyMedicine #MedicineInItaly #IMAT #RYDN #FreeMentorship #StudyAbroad #FutureDoctor",
  },
  {
    id: "18453934609135733",
    mediaType: "VIDEO",
    image: examSeason,
    permalink: "https://www.instagram.com/reel/Df2iTEhgtk3/",
    timestamp: "2026-11-17T18:07:03+0000",
    title: "Exam season can make you doubt yourself",
    caption:
      "Exam season can make you doubt yourself. One bad mark, one rejection, one tough week, and suddenly it feels like you're not good enough.\n\nBut that's not the full story. Every student who made it had days where they wanted to quit. The difference is they kept going.\n\nSo keep studying, keep showing up, and keep believing in what you're working toward. Your hard work is adding up, even when you can't see it yet.\n\n#examseason #studentlife #studymotivation #finals #RYDN",
  },
]

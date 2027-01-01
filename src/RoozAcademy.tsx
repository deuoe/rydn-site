/**
 * RooZ Academy, the private academy institution of RooZ.
 *
 * The page presents the academy the way a school presents itself: a crest
 * and hero, an about statement, a curriculum selector where each family
 * chooses where their child studies and sees only that panel, programs by
 * level, subjects, how the classrooms run, publications, admissions, and
 * questions families ask. Entrance exams fold into the panel they belong
 * to, so no parent reads three curricula that are not theirs.

 * Curriculum scope, confirmed by Sam on Jan 1, 2027: he has personally
 * taught the Ontario, Alberta, and British Columbia curricula, UK GCSE
 * and A level, and European and IB courses. United States support runs
 * through a US based tutor network, so that card registers interest
 * rather than naming faculty. IMAT is the flagship exam track, taught
 * from lived experience. UCAT and MCAT are specialist tracks registering
 * interest, with no score guarantees and no invented results.
 *
 * Honest framing throughout: the academy is registering interest for its
 * first classrooms, so there are no dates, prices, campus claims, or
 * enrolment promises here. The weekly timetable is a labelled sample of
 * the rhythm, not a live schedule. Interest is captured by email through
 * EmailCaptureForm.
 */
import { useState } from "react"
import { Link as RouterLink } from "react-router-dom"
import { motion } from "motion/react"
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  BookMarked,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Dna,
  FlaskConical,
  GraduationCap,
  Landmark,
  Layers,
  MapPin,
  MonitorPlay,
  NotebookPen,
  Presentation,
  School,
  Sigma,
  SquareFunction,
  Target,
  Users,
} from "lucide-react"
import Container from "./components/Container"
import Heading from "./components/Heading"
import EmailCaptureForm from "./components/EmailCaptureForm"
import RydnSeal from "./components/RydnSeal"
import { ButtonLink } from "./components/Button"

const HERO_POINTS = [
  "Classes capped at 12 students",
  "Live, small-group classrooms",
  "Original booklets and modules",
  "Progress reports for families",
]

const PRINCIPLES = [
  {
    Icon: Users,
    title: "Teach in small rooms",
    body: "Every classroom is capped at 12 students, so the teacher knows each student by name, level, and next step.",
  },
  {
    Icon: NotebookPen,
    title: "Write our own materials",
    body: "Booklets, interactive modules, and assessments are written in house for the exact course a class is studying.",
  },
  {
    Icon: ClipboardCheck,
    title: "Assess, then report",
    body: "Regular curriculum-aligned assessments show what has landed, and families receive progress reports they can act on.",
  },
  {
    Icon: Target,
    title: "Place by readiness",
    body: "Students join the classroom that matches their current level and goals, not only the grade on their report card.",
  },
]

type CurriculumId = "canada" | "united-states" | "united-kingdom" | "ib-europe"

const CURRICULUM_PANELS: {
  id: CurriculumId
  tab: string
  eyebrow: string
  title: string
  body: string
  points: string[]
  exams: string
  cta: string
}[] = [
  {
    id: "canada",
    tab: "Canada",
    eyebrow: "Canada",
    title: "Canadian curricula, taught course by course.",
    body: "The Ontario, Alberta, and British Columbia curricula are taught directly at the academy, with other provinces available on request. Provincial courses differ in name, order, and emphasis, so teaching follows the exact course on the student's timetable, from Grade 6 through college and university.",
    points: [
      "Ontario, Alberta, and British Columbia taught directly, other provinces on request",
      "Grades 6 to 12, plus college and university courses",
      "Homework support, assessment and test preparation, and ongoing course support",
      "Mathematics, calculus, biology, chemistry, and physics",
    ],
    exams:
      "Assessment and test preparation is built into every program, with marked practice before major school tests and final assessments.",
    cta: "Register interest, Canada",
  },
  {
    id: "united-states",
    tab: "United States",
    eyebrow: "United States",
    title: "US courses and tests, matched to the student.",
    body: "Support for US high school and college courses, AP subjects, and the SAT and ACT runs through our network of US based tutors. Register interest and we will match the student with a tutor who teaches their course and their test.",
    points: [
      "AP mathematics and science subjects",
      "SAT and ACT preparation",
      "High school and college course support",
      "Homework support and ongoing course support between classes",
    ],
    exams:
      "MCAT preparation for North American medical schools is a specialist track at the academy, currently registering interest, built around the science sections, critical reasoning, and full length practice under timed conditions.",
    cta: "Register interest, United States",
  },
  {
    id: "united-kingdom",
    tab: "United Kingdom",
    eyebrow: "United Kingdom",
    title: "GCSE and A level, subject by subject.",
    body: "GCSE and A level mathematics and science, taught to the specification the student is entered for, with past paper practice and marking that shows exactly where marks are won and lost before the real sitting. Entrance preparation is available for students applying to selective schools and sixth forms.",
    points: [
      "GCSE mathematics, biology, chemistry, and physics",
      "A level mathematics and sciences",
      "Entrance preparation for selective schools and sixth forms",
      "Homework support and assessment preparation through the school year",
    ],
    exams:
      "UCAT preparation for UK medicine and dentistry is a specialist track at the academy, currently registering interest, covering the aptitude sections, timed question practice, and the situational judgement test.",
    cta: "Register interest, United Kingdom",
  },
  {
    id: "ib-europe",
    tab: "IB and Europe",
    eyebrow: "IB and Europe",
    title: "IB and European pathways, including medicine.",
    body: "IB Middle Years and Diploma Programme mathematics and science, taught syllabus topic by topic, plus preparation for European university entrance. For students aiming at medicine in Europe, the academy teaches the entrance route it knows from the inside.",
    points: [
      "IB MYP and Diploma Programme mathematics and science",
      "European university entrance preparation",
      "Medicine pathways, including the IMAT for Italy",
      "Timed practice under exam conditions, with feedback on every paper",
    ],
    exams:
      "IMAT is our flagship exam track: the entrance exam for English taught medicine programs in Italy, taught from lived experience of the application, the exam, and the ranking, with subject teaching, timed practice, and strategy for the test day itself.",
    cta: "Register interest, IB and Europe",
  },
]

const PROGRAMS = [
  {
    Icon: School,
    level: "Grades 6 to 8",
    title: "Middle School",
    who: "For students building the foundations everything else stands on, and for families who want strong habits formed early.",
    subjects: ["Mathematics", "Science"],
    gets: [
      "Weekly live classroom in maths and science",
      "Homework support between classes",
      "Academy booklet for every unit",
      "Progress updates for families",
    ],
  },
  {
    Icon: BookOpen,
    level: "Grades 9 to 12",
    title: "High School",
    who: "For students who want their school subjects taught properly, in a small room, with time for every question.",
    subjects: ["Mathematics", "Calculus", "Biology", "Chemistry", "Physics"],
    gets: [
      "Subject classrooms matched to the school course",
      "Homework support and ongoing course support",
      "Assessment and test preparation with feedback",
      "Exam preparation before major tests",
    ],
  },
  {
    Icon: GraduationCap,
    level: "IB and AP",
    title: "IB and AP",
    who: "For diploma and advanced placement students who need teaching that follows their syllabus topic by topic.",
    subjects: [
      "IB Mathematics AA and AI, SL and HL",
      "AP Calculus",
      "AP Biology, Chemistry, and Physics",
    ],
    gets: [
      "Syllabus-mapped classroom teaching",
      "Topic booklets, including academy publications",
      "Timed practice under exam conditions",
      "Feedback that names the next mark to win",
    ],
  },
  {
    Icon: Landmark,
    level: "After Grade 12",
    title: "College and University Preparation",
    who: "For students heading into college or university science, engineering, or health programs, and for students already there who want support in their current courses.",
    subjects: ["Calculus", "Biology", "Chemistry", "Physics"],
    gets: [
      "Bridge modules between school, college, and university",
      "Ongoing support in current college and university courses",
      "Assessment and test preparation at first-year standard",
      "Study systems for heavy course loads",
    ],
  },
]

const SUBJECTS = [
  {
    Icon: Sigma,
    title: "Mathematics",
    body: "Number sense, algebra, functions, and geometry, taught from first principles to full problem solving.",
  },
  {
    Icon: SquareFunction,
    title: "Calculus",
    body: "Limits, derivatives, and integrals, with the modelling mindset that makes calculus useful, not just procedural.",
  },
  {
    Icon: Dna,
    title: "Biology",
    body: "Cells, genetics, and human systems, connected into one story students can explain, not only memorise.",
  },
  {
    Icon: FlaskConical,
    title: "Chemistry",
    body: "Atoms, reactions, and equilibrium, with careful attention to the calculations students usually lose marks on.",
  },
  {
    Icon: Atom,
    title: "Physics",
    body: "Mechanics, energy, and waves, built on diagrams, units, and reasoning before formulas.",
  },
]

const CLASSROOM_FEATURES = [
  {
    Icon: Presentation,
    title: "Live small-group teaching",
    body: "Classes are taught live by a teacher, in rooms capped at 12 students. Students ask, answer, and work problems in the open, the way a real classroom runs.",
  },
  {
    Icon: CalendarDays,
    title: "A weekly rhythm",
    body: "Each subject meets on a set day each week, so learning compounds. Families always know when class is, and students always know what comes next.",
  },
  {
    Icon: ClipboardCheck,
    title: "Regular assessments",
    body: "Short curriculum-aligned assessments close each unit. They are marked, returned with feedback, and used to plan the following weeks.",
  },
  {
    Icon: BookMarked,
    title: "Original materials in every class",
    body: "Students learn from academy booklets and interactive modules written for their course, not photocopied worksheets.",
  },
]

const SAMPLE_WEEK = [
  {
    day: "Monday",
    blocks: [
      { time: "4:30 PM", title: "Middle School Mathematics", level: "Grades 6 to 8" },
      { time: "6:00 PM", title: "IB Mathematics AA HL", level: "IB" },
    ],
  },
  {
    day: "Tuesday",
    blocks: [
      { time: "4:30 PM", title: "High School Chemistry", level: "Grades 11 to 12" },
      { time: "6:00 PM", title: "High School Physics", level: "Grades 11 to 12" },
    ],
  },
  {
    day: "Wednesday",
    blocks: [
      { time: "4:30 PM", title: "Middle School Science", level: "Grades 6 to 8" },
      { time: "6:00 PM", title: "Calculus", level: "Grades 12 and AP" },
    ],
  },
  {
    day: "Thursday",
    blocks: [
      { time: "4:30 PM", title: "High School Mathematics", level: "Grades 9 to 10" },
      { time: "6:00 PM", title: "Biology", level: "Grades 11 to 12 and AP" },
    ],
  },
  {
    day: "Saturday",
    blocks: [
      { time: "10:00 AM", title: "Assessment and problem studio", level: "All programs" },
      { time: "11:30 AM", title: "University Preparation", level: "After Grade 12" },
    ],
  },
]

const RESOURCES = [
  {
    Icon: BookOpen,
    title: "Booklets",
    body: "Print-ready unit booklets that carry the theory, worked examples, and practice for each course, written by the academy.",
  },
  {
    Icon: MonitorPlay,
    title: "Interactive modules",
    body: "Guided digital modules that let students test ideas, step through solutions, and check understanding between classes.",
  },
  {
    Icon: ClipboardCheck,
    title: "Assessments",
    body: "Curriculum-aligned quizzes and unit assessments, marked with feedback, so progress is measured and not guessed.",
  },
]

const ADMISSIONS = [
  {
    step: "01",
    title: "Register interest",
    body: "Leave your email below and tell us the student's grade and subjects when we write back. There is no obligation at this stage.",
  },
  {
    step: "02",
    title: "Consultation and placement",
    body: "We meet the family, review the student's current course and goals, and place them in the classroom that fits their level.",
  },
  {
    step: "03",
    title: "Join your classroom",
    body: "The student joins a small weekly classroom with its own booklet, rhythm, assessments, and progress reports home.",
  },
]

const FAQS = [
  {
    q: "Who is RooZ Academy for?",
    a: "Students from Grade 6 through university preparation who study mathematics and science and learn best in a small classroom with a teacher who knows them. Families register interest first, and placement is by readiness, so a student can join a classroom above or below their school grade when that is the right fit.",
  },
  {
    q: "Which curricula do you teach?",
    a: "Choose your curriculum in the selector above: Canada, the United States, the United Kingdom, or IB and Europe. In Canada, the Ontario, Alberta, and British Columbia curricula are taught directly, with other provinces on request, from Grade 6 through college and university courses. Tell us the student's school, course, and curriculum when you register and we will confirm the match before enrolment.",
  },
  {
    q: "Do you prepare students for entrance exams like IMAT, UCAT and MCAT?",
    a: "Yes, and each exam sits inside its curriculum in the selector above. IMAT preparation for medicine in Italy is our flagship exam track under IB and Europe, taught from lived experience. UCAT sits under United Kingdom and MCAT under United States, both specialist tracks currently registering interest, and GCSE preparation runs subject by subject to the student's exam board. We prepare students thoroughly and honestly, and we never guarantee a score, because no academy can.",
  },
  {
    q: "How are classes taught?",
    a: "Live, in small groups capped at 12 students, on a weekly rhythm for each subject. Every class works from academy booklets and interactive modules, and each unit closes with a curriculum-aligned assessment that is marked and returned with feedback. Classroom format and meeting details are confirmed with registered families before enrolment.",
  },
  {
    q: "When do the first classrooms open?",
    a: "The academy is registering interest now and forming its first classrooms by level and subject. Registered families hear first when their classroom is ready, with the schedule and start details confirmed before anyone enrols.",
  },
  {
    q: "What does it cost?",
    a: "Fees are shared with registered families before enrolment, once the classroom, subject, and schedule are confirmed. Registering interest costs nothing and carries no obligation.",
  },
  {
    q: "How does placement work?",
    a: "After you register, we hold a consultation with the family, look at the student's current course, recent work, and goals, and use a short placement assessment where it helps. The aim is simple: the student sits in the room where the teaching matches what they are ready to learn next.",
  },
  {
    q: "How will families know how their student is doing?",
    a: "Through the assessments themselves and through progress reports home. Each report covers what was taught, how the student performed, and what the next focus is, so there are no surprises at report card time.",
  },
]

export default function RoozAcademy() {
  const [curriculumId, setCurriculumId] = useState<CurriculumId>("canada")
  const curriculum =
    CURRICULUM_PANELS.find((panel) => panel.id === curriculumId) ??
    CURRICULUM_PANELS[0]

  return (
    <>
      {/* ============================== HERO ============================== */}
      <section className="relative isolate overflow-hidden bg-rydn-navy-deep text-white">
        <div className="absolute inset-0 -z-10" aria-hidden>
          <div className="pattern-gold absolute inset-0 opacity-60" />
          <div className="absolute -top-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-rydn-gold/15 blur-3xl" />
          <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-rydn-navy blur-3xl" />
          <div className="grain" />
        </div>

        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-rydn-gold/40 bg-rydn-gold/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-rydn-gold-light">
                <GraduationCap size={15} aria-hidden />
                Welcome to the new academic year!
              </span>
              <p className="mt-8 text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-rydn-gold-light">
                RooZ Academy · A RooZ institution
              </p>
              <h1 className="font-display mt-4 text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08]">
                A private academy for{" "}
                <span className="bg-gradient-to-r from-rydn-gold via-rydn-gold-light to-rydn-gold bg-clip-text text-transparent">
                  mathematics and science.
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white/85">
                RooZ Academy teaches mathematics, calculus, biology, chemistry,
                and physics in small live classrooms, from middle school to
                university preparation. Every class learns from original
                booklets and modules written in house, and every family
                receives progress reports along the way.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href="#register" variant="academy" className="px-7 py-3.5">
                  Register interest
                  <ArrowRight size={16} aria-hidden />
                </ButtonLink>
                <ButtonLink href="#programs" variant="ghostLight" className="px-7 py-3.5">
                  Explore programs
                </ButtonLink>
              </div>

              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/75">
                {HERO_POINTS.map((point) => (
                  <li key={point} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={16} className="text-rydn-gold" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* The academy crest panel, the seal as institutional identity. */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="frame-gold-double rounded-[2rem] bg-white/[0.04] px-8 py-10 text-center backdrop-blur"
            >
              <RydnSeal className="mx-auto h-44 w-44 text-rydn-gold sm:h-52 sm:w-52" />
              <p className="font-display mt-6 text-3xl font-semibold">RooZ Academy</p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Mathematics and science, taught in small classrooms.
              </p>
              <div
                className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-rydn-gold to-transparent"
                aria-hidden
              />
              <dl className="mt-6 space-y-3 text-left text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="inline-flex items-center gap-2 text-white/60">
                    <MapPin size={15} className="text-rydn-gold" aria-hidden />
                    Based in
                  </dt>
                  <dd className="font-semibold text-white">Toronto, Canada</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="inline-flex items-center gap-2 text-white/60">
                    <Users size={15} className="text-rydn-gold" aria-hidden />
                    Classroom size
                  </dt>
                  <dd className="font-semibold text-white">Capped at 12 students</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="inline-flex items-center gap-2 text-white/60">
                    <Layers size={15} className="text-rydn-gold" aria-hidden />
                    Levels
                  </dt>
                  <dd className="font-semibold text-white">Grade 6 to university</dd>
                </div>
              </dl>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ============================== ABOUT ============================== */}
      <section className="bg-white py-20 dark:bg-slate-900">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <Heading
                index="01"
                tone="formal"
                align="left"
                eyebrow="About the academy"
                text="An academy built around the classroom."
              />
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                <p>
                  RooZ Academy is the private academy of RooZ, part of the RooZ
                  Youth Development Network (RYDN) and based in Toronto,
                  Canada. Where RYDN mentors students one on one, the academy
                  teaches them in classrooms: small, live, and organised by
                  level and subject.
                </p>
                <p>
                  The academy writes its own learning resources. Booklets,
                  interactive modules, and curriculum-aligned assessments are
                  developed in house for the courses our students actually
                  take, beginning with our first publication for IB
                  Mathematics. The RYDN 2026 seal is the academy's
                  institutional mark, and it stands for a simple standard:
                  serious teaching, in small rooms, with materials worthy of
                  the students in them.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PRINCIPLES.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="card-ring rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rydn-navy text-rydn-gold-light shadow-md dark:bg-rydn-navy-deep">
                    <p.Icon size={22} aria-hidden />
                  </span>
                  <h3 className="font-display mt-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {p.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ========================= CURRICULUM SELECTOR ========================= */}
      <section id="curricula" className="scroll-mt-24 bg-slate-50 py-20 dark:bg-slate-950">
        <Container>
          <Heading
            index="02"
            eyebrow="Curriculum"
            text="Find your curriculum"
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Choose your curriculum, and see only what belongs to your family.
            Teaching follows the exact course, specification, and exam the
            student is actually in.
          </p>

          <div
            role="tablist"
            aria-label="Choose your curriculum"
            className="mt-14 flex flex-wrap items-end justify-center gap-x-10 gap-y-4"
          >
            {CURRICULUM_PANELS.map((panel) => {
              const selected = panel.id === curriculumId
              return (
                <button
                  key={panel.id}
                  type="button"
                  role="tab"
                  id={`curriculum-tab-${panel.id}`}
                  aria-selected={selected}
                  aria-controls={`curriculum-panel-${panel.id}`}
                  onClick={() => setCurriculumId(panel.id)}
                  className={`border-b-2 pb-3 text-sm font-semibold uppercase tracking-[0.2em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-rydn-gold focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950 ${
                    selected
                      ? "border-rydn-gold text-slate-900 dark:text-slate-100"
                      : "border-transparent text-slate-500 hover:border-rydn-gold/40 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  {panel.tab}
                </button>
              )
            })}
          </div>

          <motion.article
            key={curriculum.id}
            role="tabpanel"
            id={`curriculum-panel-${curriculum.id}`}
            aria-labelledby={`curriculum-tab-${curriculum.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mx-auto mt-16 max-w-3xl"
          >
            <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-rydn-gold-dark dark:text-rydn-gold-light">
              {curriculum.eyebrow}
            </p>
            <h3 className="font-display mt-4 text-center text-3xl font-semibold leading-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
              {curriculum.title}
            </h3>
            <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              {curriculum.body}
            </p>

            <ul className="mt-12">
              {curriculum.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 border-t border-rydn-gold/40 py-4 text-left text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-rydn-gold-dark dark:text-rydn-gold"
                    aria-hidden
                  />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-rydn-gold/40 pt-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rydn-gold-dark dark:text-rydn-gold-light">
                Entrance exams
              </p>
              <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
                {curriculum.exams}
              </p>
              {curriculum.id === "ib-europe" && (
                <RouterLink
                  to="/med"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-rydn-navy transition hover:gap-3 dark:text-rydn-gold-light"
                >
                  Explore RooZ Med
                  <ArrowRight size={16} aria-hidden />
                </RouterLink>
              )}
            </div>

            <div className="mt-12 text-center">
              <a
                href="#register"
                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-rydn-navy transition hover:gap-3 dark:text-rydn-gold-light"
              >
                {curriculum.cta}
                <ArrowRight size={16} aria-hidden />
              </a>
            </div>
          </motion.article>

          <p className="mx-auto mt-16 max-w-xl text-center text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            We prepare students thoroughly and honestly. No score is ever
            guaranteed, because no honest academy can guarantee one.
          </p>
        </Container>
      </section>

      {/* ============================== PROGRAMS ============================== */}
      <section id="programs" className="scroll-mt-24 bg-white py-20 dark:bg-slate-900">
        <Container>
          <Heading
            index="03"
            eyebrow="Programs"
            text="Four levels. One standard of teaching."
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Students are placed by readiness, so the level is a starting point
            for the conversation, not a box. Every program combines weekly
            classroom teaching with homework support, assessment and test
            preparation, and ongoing course support, using academy materials
            and progress reports home.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROGRAMS.map((program, i) => (
              <motion.article
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="card-ring flex flex-col rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm transition hover:shadow-xl dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rydn-navy to-rydn-navy-deep text-rydn-gold-light shadow-lg">
                    <program.Icon size={26} aria-hidden />
                  </span>
                  <span className="rounded-full border border-rydn-gold/50 bg-rydn-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rydn-gold-dark dark:text-rydn-gold-light">
                    {program.level}
                  </span>
                </div>
                <h3 className="font-display mt-5 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {program.title}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
                  {program.who}
                </p>

                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Subjects covered
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {program.subjects.map((subject) => (
                    <li
                      key={subject}
                      className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {subject}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  What students get
                </p>
                <ul className="mt-3 space-y-2">
                  {program.gets.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-rydn-gold-dark dark:text-rydn-gold"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* ============================== SUBJECTS ============================== */}
      <section className="bg-slate-50 py-20 dark:bg-slate-950">
        <Container>
          <Heading
            index="04"
            eyebrow="Subjects"
            text="Five subjects, taught properly."
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            The academy teaches only mathematics and science, and teaches them
            in depth. Depth is the point: fewer subjects, better classrooms,
            stronger materials.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {SUBJECTS.map((subject, i) => (
              <motion.div
                key={subject.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-rydn-gold/60 bg-rydn-navy text-rydn-gold-light shadow-md dark:bg-rydn-navy-deep">
                  <subject.Icon size={24} aria-hidden />
                </span>
                <h3 className="font-display mt-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {subject.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {subject.body}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ========================= CLASSROOMS AND TEACHING ========================= */}
      <section className="relative overflow-hidden bg-rydn-navy py-20 text-white dark:bg-rydn-navy-deep">
        <div className="absolute inset-0" aria-hidden>
          <div className="pattern-gold absolute inset-0 opacity-40" />
          <div className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-rydn-gold/10 blur-3xl" />
        </div>
        <Container className="relative">
          <Heading
            index="05"
            tone="dark"
            eyebrow="Classrooms and teaching"
            text="How an academy week runs."
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-white/80">
            A RooZ Academy classroom is a real class: a teacher, a small room
            of students at the same level, a booklet on the desk, and work
            that is assessed and reported home.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CLASSROOM_FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-white/15 bg-white/[0.05] p-8 backdrop-blur transition hover:bg-white/[0.08]"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rydn-gold text-rydn-navy-deep shadow-lg">
                  <feature.Icon size={22} aria-hidden />
                </span>
                <h3 className="font-display mt-4 text-2xl font-semibold">{feature.title}</h3>
                <p className="mt-3 leading-relaxed text-white/75">{feature.body}</p>
              </motion.div>
            ))}
          </div>

          {/* Sample weekly rhythm, clearly labelled as a sample. */}
          <div className="frame-gold-double mt-14 rounded-[2rem] bg-rydn-navy-deep/80 p-6 backdrop-blur sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-2xl font-semibold">
                A sample weekly rhythm
              </h3>
              <span className="rounded-full border border-rydn-gold/50 bg-rydn-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rydn-gold-light">
                Sample only
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
              This is an example of how the academy's week is shaped, not a
              live schedule. Final classroom days and times are confirmed
              with registered families before enrolment.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {SAMPLE_WEEK.map((day) => (
                <div
                  key={day.day}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-rydn-gold-light">
                    {day.day}
                  </h4>
                  <div className="mt-4 space-y-3">
                    {day.blocks.map((block) => (
                      <div
                        key={block.title}
                        className="rounded-xl border-l-2 border-rydn-gold bg-white/[0.05] px-3 py-2.5"
                      >
                        <p className="text-xs font-semibold tabular-nums text-rydn-gold-light">
                          {block.time}
                        </p>
                        <p className="mt-1 text-sm font-semibold leading-snug text-white">
                          {block.title}
                        </p>
                        <p className="mt-0.5 text-xs text-white/60">{block.level}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ========================= PUBLICATIONS AND RESOURCES ========================= */}
      <section className="bg-slate-50 py-20 dark:bg-slate-950">
        <Container>
          <Heading
            index="06"
            eyebrow="Publications and resources"
            text="We publish what we teach."
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            An academy should stand behind its materials. Ours are written in
            house, used in our classrooms, and published under the seal.
          </p>

          <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            {/* First publication, presented as the book itself. */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-[2rem] bg-rydn-navy-deep p-8 text-white shadow-xl sm:p-10"
            >
              <div className="pattern-gold absolute inset-0 opacity-50" aria-hidden />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-full border border-rydn-gold/50 bg-rydn-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rydn-gold-light">
                    First publication
                  </span>
                  <RydnSeal className="h-16 w-16 shrink-0 text-rydn-gold" spin={false} />
                </div>
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-rydn-gold-light">
                  RooZ Academy
                </p>
                <h3 className="font-display mt-3 text-4xl font-semibold leading-tight">
                  Beyond Free Fall
                </h3>
                <p className="font-display mt-2 text-xl italic text-white/85">
                  Differential Equations and Mathematical Modelling
                </p>
                <div
                  className="mt-6 h-px w-24 bg-gradient-to-r from-rydn-gold via-rydn-gold-light to-transparent"
                  aria-hidden
                />
                <dl className="mt-6 space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/60">Level</dt>
                    <dd className="text-right font-semibold">
                      IB Mathematics: Analysis and Approaches HL
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-white/60">Published</dt>
                    <dd className="font-semibold">November 2026</dd>
                  </div>
                </dl>
                <p className="mt-6 text-sm leading-relaxed text-white/75">
                  The academy's first book takes HL students from the physics
                  of falling bodies into the differential equations that
                  describe it, the standard our classroom materials are
                  written to.
                </p>
              </div>
            </motion.article>

            <div className="grid grid-cols-1 gap-6">
              {RESOURCES.map((resource, i) => (
                <motion.div
                  key={resource.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="card-ring flex gap-5 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-rydn-navy to-rydn-navy-deep text-rydn-gold-light shadow-md">
                    <resource.Icon size={22} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                      {resource.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {resource.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ============================== ADMISSIONS ============================== */}
      <section className="bg-white py-20 dark:bg-slate-900">
        <Container>
          <Heading
            index="07"
            eyebrow="Admissions"
            text="Joining the academy, in three steps."
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            The first classrooms are forming now by level and subject.
            Registering interest is the first step, and it carries no
            obligation.
          </p>

          <div className="relative mx-auto mt-14 max-w-5xl">
            <div
              className="absolute left-[16%] right-[16%] top-7 hidden h-0.5 bg-gradient-to-r from-rydn-gold via-rydn-gold-light to-rydn-gold-dark md:block"
              aria-hidden
            />
            <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
              {ADMISSIONS.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="rounded-3xl border border-amber-200 bg-amber-50 p-7 text-center shadow-sm dark:border-amber-900/60 dark:bg-amber-950/30"
                >
                  <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rydn-gold font-display text-lg font-bold text-rydn-navy-deep shadow-md">
                    {step.step}
                  </span>
                  <h3 className="font-display mt-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {step.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ============================== FAQ ============================== */}
      <section className="bg-slate-50 py-20 dark:bg-slate-950">
        <Container>
          <Heading
            index="08"
            eyebrow="Questions families ask"
            text="Before you register."
          />

          <div className="mx-auto mt-14 max-w-3xl space-y-4">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-7 py-5 font-display text-lg font-semibold text-slate-900 marker:hidden dark:text-slate-100 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDown
                    size={20}
                    className="shrink-0 text-rydn-gold-dark transition-transform group-open:rotate-180 dark:text-rydn-gold"
                    aria-hidden
                  />
                </summary>
                <p className="px-7 pb-6 leading-relaxed text-slate-600 dark:text-slate-400">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* ============================== CLOSING CTA ============================== */}
      <section
        id="register"
        className="relative scroll-mt-24 overflow-hidden bg-rydn-navy-deep py-24 text-white"
      >
        <div className="absolute inset-0" aria-hidden>
          <div className="pattern-gold absolute inset-0 opacity-50" />
          <div className="absolute -top-32 left-1/2 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-rydn-gold/15 blur-3xl" />
          <div className="grain" />
        </div>
        <Container className="relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >
            <RydnSeal className="mx-auto h-28 w-28 text-rydn-gold" />
            <h2 className="font-display mt-8 text-4xl font-semibold leading-tight sm:text-5xl">
              The first classrooms are forming.
              <br />
              <span className="bg-gradient-to-r from-rydn-gold via-rydn-gold-light to-rydn-gold bg-clip-text text-transparent">
                Reserve your student's place in line.
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Leave your email and we will write back to arrange a
              consultation and placement, whether the student studies a
              Canadian, US, UK, or European curriculum. Registered families
              hear first when their classroom opens, with schedule and fees
              confirmed before enrolment.
            </p>

            <div className="mx-auto mt-10 w-full max-w-md text-left">
              <EmailCaptureForm
                source="RooZ Academy interest"
                buttonLabel="Register interest"
                successMessage="Thanks! We will write back to arrange a consultation and placement."
                inputClassName="flex-1 rounded-full border border-white/25 bg-white/10 px-5 py-4 text-base text-white placeholder-white/50 backdrop-blur focus:outline-none focus:ring-2 focus:ring-rydn-gold disabled:opacity-60"
                buttonClassName="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 px-6 py-4 text-base font-bold text-slate-900 shadow-lg transition hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>

            <div className="mt-12">
              <RouterLink
                to="/"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <ArrowLeft size={16} aria-hidden />
                Back to RooZ
              </RouterLink>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  )
}

import App from './App.jsx'
import PlatformPage from './pages/PlatformPage.jsx'
import HowItWorksPage from './pages/HowItWorksPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import BeforeCall from './BeforeCall.jsx'
import Compare, { COMPARE_PATH } from './Compare.jsx'
import Blog, { BLOG_PATH, POST_PATHS } from './Blog.jsx'
import LocationPage, { METRO_PATHS, NATIONWIDE_PATH, TEXAS_PATH } from './LocationPage.jsx'
import Questions, { QUESTIONS_PATH } from './Questions.jsx'
import VisibilityCheck from './VisibilityCheck.jsx'
import FieldNotes, { FIELD_NOTES_PATH } from './FieldNotes.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

const PAGES = {
  '/': App,
  '/arc': PlatformPage,
  '/platform': PlatformPage,
  '/what-we-do': HowItWorksPage,
  '/how-it-works': HowItWorksPage,
  '/about': AboutPage,
  '/before-your-call': BeforeCall,
  '/visibility-check': VisibilityCheck,
  [FIELD_NOTES_PATH]: FieldNotes,
  [COMPARE_PATH]: Compare,
  [NATIONWIDE_PATH]: LocationPage,
  [TEXAS_PATH]: LocationPage,
  [QUESTIONS_PATH]: Questions,
  ...Object.fromEntries(METRO_PATHS.map((p) => [p, LocationPage])),
  [BLOG_PATH]: Blog,
  ...Object.fromEntries(POST_PATHS.map((p) => [p, Blog])),
}

export const normalizePath = (path) => path.replace(/\/+$/, '') || '/'

// Shared by the browser router and the build-time prerender.
export const pageFor = (path) => PAGES[normalizePath(path)] || NotFoundPage

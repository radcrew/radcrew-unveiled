import { lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { PageTransitionLayout } from "@components/PageTransitionLayout";
import { Toaster } from "@components/ui/toaster";
import { ChatWidget } from "@components/chat-widget";
import { BackToTop } from "@components/BackToTop";
import { ScrollProgress } from "@components/motion/ScrollProgress";
import { Index } from "./pages/Index.tsx";

// Every page but home loads on its first visit, so a visitor who only reads the
// home page downloads none of them. `PageTransitionLayout` holds the Suspense.
const JournalIndex = lazy(() => import("./pages/JournalIndex.tsx").then((m) => ({ default: m.JournalIndex })));
const JournalPost = lazy(() => import("./pages/JournalPost.tsx").then((m) => ({ default: m.JournalPost })));
const Careers = lazy(() => import("./pages/Careers.tsx").then((m) => ({ default: m.Careers })));
const JobOpening = lazy(() => import("./pages/JobOpening.tsx").then((m) => ({ default: m.JobOpening })));
const NotFound = lazy(() => import("./pages/NotFound.tsx").then((m) => ({ default: m.NotFound })));

export const App = () => (
  <>
    <Toaster />
    <BrowserRouter>
      <ScrollProgress />
      <Routes>
        <Route element={<PageTransitionLayout />}>
          <Route path="/" element={<Index />} />
          <Route path="/journal" element={<JournalIndex />} />
          <Route path="/journal/:slug" element={<JournalPost />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:slug" element={<JobOpening />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <ChatWidget />
      <BackToTop />
    </BrowserRouter>
  </>
);

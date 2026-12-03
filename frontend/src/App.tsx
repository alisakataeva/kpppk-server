import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { Header } from '@/components/layout/Header';
import { TopNav } from '@/components/layout/TopNav';
import { Footer } from '@/components/layout/Footer';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { MobileNavProvider } from '@/components/layout/MobileNavContext';

// Pages
import { Landing } from '@/views/Landing';
import { BlankPage } from '@/views/BlankPage';
import { EventList } from '@/views/events/EventList';
import { EventDetail } from '@/views/events/EventDetail';
import { NewsList } from '@/views/news/NewsList';
import { NewsDetail } from '@/views/news/NewsDetail';
import { ProgramList } from '@/views/programs/ProgramList';
import { ProgramDetail } from '@/views/programs/ProgramDetail';
import { CommonInfoPage } from '@/views/pages/CommonInfoPage';
import { Professionalitet } from '@/views/Professionalitet';
import { Championship } from '@/views/Championship';
import { Schedule } from '@/views/Schedule';
import { Search } from '@/views/Search';
import { SiteMap } from '@/views/SiteMap';
import { PageNotFound } from '@/views/PageNotFound';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 минут
      retry: 1,
    },
  },
});

function AppWithProviders() {
  return (
    <QueryClientProvider client={queryClient}>
      <MobileNavProvider>
        <BrowserRouter>
          <Header />
          <CookieBanner />
          <TopNav />
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/blank" element={<BlankPage />} />

            <Route path="/events" element={<EventList />} />
            <Route path="/events/:id" element={<EventDetail />} />

            <Route path="/news" element={<NewsList />} />
            <Route path="/news/:id" element={<NewsDetail />} />

            <Route path="/programs" element={<ProgramList />} />
            <Route path="/programs/:id" element={<ProgramDetail />} />

            <Route path="/prof" element={<Professionalitet />} />
            <Route path="/champ" element={<Championship />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/sitemap" element={<SiteMap />} />
            <Route path="/search" element={<Search />} />

            <Route path="/page/:page_group/:page_code" element={<CommonInfoPage />} />

            <Route path="*" element={<PageNotFound />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </MobileNavProvider>
    </QueryClientProvider>
  );
}

export default AppWithProviders;

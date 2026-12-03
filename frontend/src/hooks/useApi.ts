import { useQuery } from '@tanstack/react-query';
import {
  newsApi,
  programApi,
  pageApi,
  searchApi,
  sliderApi,
} from '@/services/api';

export function useNewsList(page: number = 1) {
  return useQuery({
    queryKey: ['news', 'list', page],
    queryFn: () => newsApi.list(),
    select: (data) => data.news_list,
  });
}

export function useNewsPagination(page: number) {
  return useQuery({
    queryKey: ['news', 'pagination', page],
    queryFn: () => newsApi.pagination(page),
    select: (data) => data.news_pagination,
  });
}

export function useNewsLanding() {
  return useQuery({
    queryKey: ['news', 'landing'],
    queryFn: () => newsApi.landing(),
    select: (data) => data.news_list,
  });
}

export function useNewsDetail(id: number | undefined) {
  return useQuery({
    queryKey: ['news', 'detail', id],
    queryFn: () => newsApi.detail(id!),
    select: (data) => data.news_detail,
    enabled: !!id,
  });
}

export function useProgramList() {
  return useQuery({
    queryKey: ['program', 'list'],
    queryFn: () => programApi.list(),
    select: (data) => data.program_list,
  });
}

export function useProgramLanding() {
  return useQuery({
    queryKey: ['program', 'landing'],
    queryFn: () => programApi.landing(),
    select: (data) => data.program_list,
  });
}

export function useProgramDetail(id: number | undefined) {
  return useQuery({
    queryKey: ['program', 'detail', id],
    queryFn: () => programApi.detail(id!),
    select: (data) => data.program_detail,
    enabled: !!id,
  });
}

export function usePageGroup(group: string | undefined) {
  return useQuery({
    queryKey: ['page', 'group', group],
    queryFn: () => pageApi.group(group as string),
    select: (data) => data.page_list.sort((a, b) => a.order - b.order),
    enabled: !!group,
  });
}

export function useSearchPages(query: string) {
  return useQuery({
    queryKey: ['search', 'pages', query],
    queryFn: () => searchApi.pages(query),
    select: (data) => data.page_list,
    enabled: !!query.trim(),
  });
}

export function useSlider() {
  return useQuery({
    queryKey: ['slider'],
    queryFn: () => sliderApi.list(),
  });
}

/* ---- Helper для дат (перенесено из helpers.ts Vue) ---- */
const DISPLAY_DATE_OPTIONS: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
};

export function convertDate(rawDate: string) {
  try {
    return new Date(rawDate).toLocaleDateString('ru-RU', DISPLAY_DATE_OPTIONS);
  } catch {
    return rawDate;
  }
}

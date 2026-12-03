export interface News {
  id: number;
  title: string;
  text: string;
  html?: string;
  image: string;
  created_at: string;
}

export interface Program {
  id: number;
  code: string;
  name: string;
  description: string;
  image: string;
  created_at: string;
}

export interface Page {
  id: number;
  code: string;
  group: string;
  group_name?: string;
  url: string;
  title: string;
  content: string;
  order: number;
}

export interface Event {
  id: number;
  title: string;
  text: string;
  date: string;
  time: string;
}

export interface Slider {
  image_desktop: string;
  image_mobile: string;
  order: number;
  url: string;
}

export interface FileItem {
  category?: string;
  code: string;
  name: string;
  file: string;
}

export interface SiteSetting {
  code: string;
  name: string;
  value: string;
}

export interface AppLink {
  url: string;
  title: string;
}

export interface SideMenuItem {
  group: string;
  group_name?: string;
  code: string;
  url: string;
  href?: string;
  title: string;
  order: number;
  content?: string;
}

export type SideMenu = Record<string, SideMenuItem[]>;

// --- API response envelopes (Django Ninja returns { code, message, ...data }) ---

export interface BaseApiResponse {
  code: string;
  message: string;
}

export interface NewsPaginationData {
  current_page: number;
  num_pages: number;
  news_list: News[];
}

export interface NewsPaginationResponse extends BaseApiResponse {
  news_pagination: NewsPaginationData;
}

export interface NewsListResponse extends BaseApiResponse {
  news_list: News[];
}

export interface NewsDetailResponse extends BaseApiResponse {
  news_detail: News;
}

export interface ProgramListResponse extends BaseApiResponse {
  program_list: Program[];
}

export interface ProgramDetailResponse extends BaseApiResponse {
  program_detail: Program;
}

export interface PageGroupResponse extends BaseApiResponse {
  page_list: Page[];
}

export interface SearchResponse extends BaseApiResponse {
  page_list: Page[];
}

export interface FeedbackResponse extends BaseApiResponse {}

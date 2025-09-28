export interface PageSideContent {
  imageUrl?: string;
  title?: string;
  text?: string;
  isCover?: boolean;
  isEnd?: boolean;
}

export interface PageType {
  id: number;
  front: PageSideContent;
  back: PageSideContent;
}

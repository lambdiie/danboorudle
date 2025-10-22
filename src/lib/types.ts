interface Tag {
  id: number;
  name: string;
  count: number;
  copyright: string;
  image: string | null;
  artist: string | null;
  artist_link: string | null;
}

interface DanbooruTag {
  name: string;
  id: number;
  post_count: number;
}

interface DanbooruPost {
  tag_string_copyright: string;
  tag_string_artist: string;
  file_url: string;
  source: string;
  image_width: number;
  image_height: number;
  pixiv_id: string;
  is_banned: boolean,
  file_ext: string,
}

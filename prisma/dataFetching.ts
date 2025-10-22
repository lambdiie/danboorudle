import { type Tag } from "@/generated/prisma/client";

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

export async function fetchTagData(): Promise<Tag[]> {
  const tagArray: Tag[] = [];

  for (let i = 1; i <= 1; ++i) {
    const tagSearchParams = new URLSearchParams({
      "search[order]": "count",
      "search[category]": "4",
      limit: "100",
      page: `${i}`,
    });

    const tagdata = await fetch(
      "https://danbooru.donmai.us/tags.json?" + tagSearchParams
    );
    const tags = await tagdata.json();

    const newTags = await Promise.all(tags.map(async (tag: DanbooruTag) => {
      const post = await fetchPostData(tag);

      console.log(tag.name)

      return {
        name: tag.name,
        count: tag.post_count,
        copyright: post.tag_string_copyright ? post.tag_string_copyright.split(" ")[0]: null,
        image: post.file_url || null,
        artist: post.tag_string_artist ? post.tag_string_artist.split(" ")[0]: null,
        artist_link: findImage(post),
      };
    }));

    tagArray.push(...newTags);
  }

  return tagArray;
}

async function fetchPostData(tag: DanbooruTag): Promise<DanbooruPost> {
  const postSearchParams = new URLSearchParams({
    tags: tag.name + " rating:general solo",
    limit: "10",
  });

  let postdata;
  do {
    postdata = await fetch(
      "https://danbooru.donmai.us/posts.json?" + postSearchParams
    );
    await new Promise((resolve) => setTimeout(resolve, 500));
  } while (postdata.status != 200);

  const posts: DanbooruPost[] = await postdata.json();
  let index = 0;
  
  while (posts[index].is_banned || (posts[index].file_ext != "png" && posts[index].file_ext != "jpg") || !posts[index].file_url || !posts[index].source.includes("https")) {
    ++index;
  }

  return posts[index];
}

function findImage(post: DanbooruPost) {
  if (post.source) {
    if (post.pixiv_id) return "https://www.pixiv.net/artworks/" + post.pixiv_id
    return post.source;
  }
  return null;
}

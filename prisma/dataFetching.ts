import type { Tag } from "@/app/generated/prisma";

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
        artist_link: post.source || null,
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

  const posts = await postdata.json();
  let index = 0;
  while (posts.is_banned || posts.file_ext != "png" || posts.file_ext != "jpg") ++index;

  return posts[index];
}

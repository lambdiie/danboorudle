import type { Tag } from "../app/generated/prisma";

export async function fetchTagData(): Promise<Tag[]> {
  const tagArray: Tag[] = [];

  for (let i = 1; i <= 1; ++i) {
    const tagSearchParams = new URLSearchParams({
      "search[order]": "count",
      "search[category]": "4",
      limit: "1000",
      page: `${i}`,
    });

    const tagdata = await fetch(
      "https://danbooru.donmai.us/tags.json?" + tagSearchParams
    );
    const tags = await tagdata.json();

    let count = 1;
    tags.map(async (tag: DanbooruTag) => {
      const post = await fetchPostData(tag);

      return {
        name: tag.name,
        count: tag.post_count,
        copyright: post.tag_string_copyright.split(" ")[0],
        image: post.file_url,
        artist: post.tag_string_artist.split(" ")[0],
      }
    })

    tagArray.push(...tags);
  }

  return tagArray;
}

async function fetchPostData(tag: DanbooruTag): Promise<DanbooruPost> {
  const postSearchParams = new URLSearchParams({
    tags: tag.name + " rating:general solo",
    limit: "1",
  });

  const postdata = await fetch(
    "https://danbooru.donmai.us/posts.json?" + postSearchParams
  );
  const posts = await postdata.json();
  await new Promise(resolve => setTimeout(resolve, 1000));

  return posts[0];
}
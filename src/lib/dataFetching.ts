async function fetchTagData() {
  const tagArray: Tag[] = [];

  for (let i = 1; i <= 3; ++i) {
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

    tagArray.push(...tags);
  }

  return tagArray;
}

async function fetchPostData(tag: Tag) {
  const postSearchParams = new URLSearchParams({
    tags: tag.name + " rating:general solo",
    limit: "1",
  });

  const postdata = await fetch(
    "https://danbooru.donmai.us/posts.json?" + postSearchParams
  );
  const posts = await postdata.json();
  return posts[0];
}

function getRandomElement(array: Tag[]) {
  return array[Math.floor(Math.random() * array.length)];
}

export { fetchTagData, fetchPostData, getRandomElement };

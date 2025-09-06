
app.get("/posts", async (req, res) => {
  const cached = await redis.get("posts");
  if (cached) return res.json(JSON.parse(cached));

  const posts = await db.findPosts(); 
  await redis.set("posts", JSON.stringify(posts), "EX", 60); 
  res.json(posts);
});

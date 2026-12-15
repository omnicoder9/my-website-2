import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

// Load the same classic script as blog.html without starting its DOM event handler.
const script = readFileSync(new URL("../dist/js/blog.js", import.meta.url), "utf8");
const directory = runInNewContext(
  script + "\n({ blogCategoryGroups, preparedBlogPosts, getFilteredBlogPosts, getBlogCategoryPostCount, getBlogPostCategories, renderBlogCategoryBranch })",
  { document: { addEventListener() {} } }
);
const { blogCategoryGroups, preparedBlogPosts, getFilteredBlogPosts, getBlogCategoryPostCount, getBlogPostCategories } = directory;

test("an article in an AGI research topic folder gets the topic and all three parent labels", () => {
  const categories = getBlogPostCategories({
    path: "blog-articles/ai/agi/agi-research-program/control-verification-and-evaluation/example.html"
  });
  assert.deepEqual(Array.from(categories), [
    "Control, Verification, and Evaluation", "AGI Research Program", "AGI", "Artificial Intelligence"
  ]);
});

test("every article carries each ancestor of its labels exactly once, across all branches", () => {
  for (const { categories, post } of preparedBlogPosts) {
    assert.ok(categories.length > 0, post.path);
    assert.equal(categories.length, new Set(categories).size, post.path);
    for (const { parent, children } of blogCategoryGroups) {
      if (children.some((child) => categories.includes(child))) {
        assert.ok(categories.includes(parent), `${post.path} is missing ${parent}`);
      }
    }
  }
});

test("Veganism articles appear in ancestor counts and respect include and exclude filters", () => {
  const included = getFilteredBlogPosts("", ["Veganism", "Ethics", "Philosophy"], []);
  const veganismPosts = preparedBlogPosts.filter(({ post }) => post.path.startsWith("blog-articles/veganism/"));
  assert.ok(veganismPosts.length > 0);
  for (const article of veganismPosts) {
    assert.ok(included.includes(article), article.post.path);
  }
  for (const label of ["Ethics", "Philosophy"]) {
    assert.equal(getBlogCategoryPostCount(label), getFilteredBlogPosts("", [label], []).length);
    assert.equal(getFilteredBlogPosts("", ["Veganism"], [label]).length, 0);
  }
});

test("both robotics algorithms branches select the same cross-listed articles", () => {
  const algorithms = directory.renderBlogCategoryBranch("Algorithms", "filter");
  const robotics = directory.renderBlogCategoryBranch("Robotics", "filter");
  assert.match(algorithms, /value="Robotics Algorithms">\s*<span>Robotics<\/span>/);
  assert.match(robotics, /value="Robotics Algorithms">\s*<span>Algorithms<\/span>/);

  const articles = getFilteredBlogPosts("", ["Robotics Algorithms"], []);
  assert.ok(articles.length > 0);
  assert.deepEqual(getFilteredBlogPosts("", ["Robotics Algorithms", "Algorithms", "Robotics", "Engineering"], []), articles);
  for (const article of preparedBlogPosts.filter(({ post }) => post.path.startsWith("blog-articles/algorithms/robotics_algorithms/"))) {
    assert.ok(articles.includes(article), article.post.path);
  }
});

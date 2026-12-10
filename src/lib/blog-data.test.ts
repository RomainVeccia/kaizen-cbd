import { describe, it, expect } from "vitest";
import { blogPosts, getPostBySlug } from "./blog-data";

describe("blogPosts", () => {
  it("contains at least one post", () => {
    expect(blogPosts.length).toBeGreaterThan(0);
  });

  it("every post has all required fields", () => {
    for (const post of blogPosts) {
      expect(post.slug).toBeTruthy();
      expect(post.title).toBeTruthy();
      expect(post.excerpt).toBeTruthy();
      expect(post.content).toBeTruthy();
      expect(post.date).toBeTruthy();
      expect(post.author).toBeTruthy();
      expect(post.category).toBeTruthy();
      expect(post.readTime).toBeTruthy();
      expect(post.metaDescription).toBeTruthy();
    }
  });

  it("all slugs are unique", () => {
    const slugs = blogPosts.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("slugs are URL-safe (lowercase, hyphens, no spaces)", () => {
    for (const post of blogPosts) {
      expect(post.slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("dates follow YYYY-MM-DD format", () => {
    for (const post of blogPosts) {
      expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      // Also verify the date is parseable
      const parsed = new Date(post.date);
      expect(parsed.toString()).not.toBe("Invalid Date");
    }
  });

  it("metaDescription is under 160 characters (SEO best practice)", () => {
    for (const post of blogPosts) {
      expect(post.metaDescription.length).toBeLessThanOrEqual(160);
    }
  });
});

describe("getPostBySlug", () => {
  it("returns the correct post for a known slug", () => {
    const post = getPostBySlug("quest-ce-quune-doula");
    expect(post).toBeDefined();
    expect(post!.title).toContain("doula");
  });

  it("returns undefined for an unknown slug", () => {
    const post = getPostBySlug("this-slug-does-not-exist");
    expect(post).toBeUndefined();
  });

  it("returns undefined for an empty string", () => {
    const post = getPostBySlug("");
    expect(post).toBeUndefined();
  });

  it("returns a post with non-empty content", () => {
    for (const post of blogPosts) {
      const found = getPostBySlug(post.slug);
      expect(found).toBeDefined();
      expect(found!.content.length).toBeGreaterThan(50);
    }
  });
});

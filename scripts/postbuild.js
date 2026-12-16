import fs from 'fs';
import path from 'path';

const sitemap0 = path.join('dist', 'sitemap-0.xml');
const sitemap = path.join('dist', 'sitemap.xml');
const sitemapIndex = path.join('dist', 'sitemap-index.xml');

// Caddy serves the precompressed siblings of a file, so a renamed or deleted sitemap leaves
// orphans behind ({br,gz,zst}). They are never reachable (the source file is gone), they are
// uploaded by a naive tree deploy and they make the live verification fail — drop them.
const COMPRESSED_SUFFIXES = ['.br', '.gz', '.zst'];

const removeCompressedSiblings = (target) => {
  for (const suffix of COMPRESSED_SUFFIXES) {
    const sibling = `${target}${suffix}`;
    try {
      if (fs.existsSync(sibling)) {
        fs.unlinkSync(sibling);
        console.log(`Removed orphan ${sibling}`);
      }
    } catch (err) {
      console.error(`Error removing ${sibling}: ${err.message}`);
    }
  }
};

try {
  if (fs.existsSync(sitemap0)) {
    fs.renameSync(sitemap0, sitemap);
    console.log(`Successfully renamed ${sitemap0} to ${sitemap}`);
  } else {
    console.log(`${sitemap0} does not exist, skipping rename.`);
  }
  removeCompressedSiblings(sitemap0);
} catch (err) {
  console.error(`Error renaming sitemap: ${err.message}`);
}

try {
  if (fs.existsSync(sitemapIndex)) {
    fs.unlinkSync(sitemapIndex);
    console.log(`Successfully removed ${sitemapIndex}`);
  } else {
    console.log(`${sitemapIndex} does not exist, skipping removal.`);
  }
  removeCompressedSiblings(sitemapIndex);
} catch (err) {
  console.error(`Error removing sitemap index: ${err.message}`);
}

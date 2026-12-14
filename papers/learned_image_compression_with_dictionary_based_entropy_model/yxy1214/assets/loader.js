const parts = await Promise.all(
  [1, 2, 3].map(async (part) => {
    const response = await fetch(new URL(`./bundle.part${part}.txt`, import.meta.url));
    if (!response.ok) {
      throw new Error(`Tutorial bundle part ${part} failed to load`);
    }
    return response.text();
  }),
);

const bundleUrl = URL.createObjectURL(
  new Blob([parts.join('')], { type: 'text/javascript' }),
);

try {
  await import(bundleUrl);
} finally {
  URL.revokeObjectURL(bundleUrl);
}

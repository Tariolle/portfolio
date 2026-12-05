import { mkdir, writeFile } from "node:fs/promises";

const repository = "Tariolle/curriculum-vitae";
const branch = "master";

// A commit SHA avoids raw.githubusercontent.com serving a cached PDF right after a CV build.
async function resolveRef() {
  if (process.env.CV_REF) return process.env.CV_REF;

  try {
    const response = await fetch(`https://api.github.com/repos/${repository}/commits/${branch}`, {
      headers: { Accept: "application/vnd.github.sha" },
    });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);

    const sha = (await response.text()).trim();
    if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error("unexpected response");
    return sha;
  } catch (error) {
    console.warn(`Unable to resolve the latest CV commit (${error.message}); using the branch ref.`);
    return `refs/heads/${branch}`;
  }
}

const ref = await resolveRef();
const source = `https://raw.githubusercontent.com/${repository}/${ref}/main.pdf`;
const outputDirectory = new URL("../public/", import.meta.url);
const output = new URL("cv.pdf", outputDirectory);

const response = await fetch(source);

if (!response.ok) {
  throw new Error(`Unable to fetch CV: ${response.status} ${response.statusText}`);
}

const pdf = new Uint8Array(await response.arrayBuffer());
const signature = new TextDecoder().decode(pdf.subarray(0, 5));

if (signature !== "%PDF-") {
  throw new Error("Downloaded CV is not a valid PDF.");
}

await mkdir(outputDirectory, { recursive: true });
await writeFile(output, pdf);

console.log(`Synchronized CV from ${ref} (${pdf.byteLength} bytes).`);

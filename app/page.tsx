export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h2 className="mb-4 text-3xl font-bold">Blogs app</h2>

      <div className="border-2 rounded p-5 text-xl space-y-3">
        <p>
          Solution app for{" "}
          <a
            href="https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-nextjs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Full Stack Open Next.js
          </a>{" "}
          Exercises
        </p>

        <p>
          See{" "}
          <a
            href="https://github.com/sahaarnav3/FullStackOpen-NextJS"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 break-all hover:underline"
          >
            https://github.com/sahaarnav3/FullStackOpen-NextJS
          </a>{" "}
          for the source code
        </p>
      </div>
    </div>
  );
}

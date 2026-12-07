import registry from "@/registry.json"

export default function Page() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-12">
      <h1 className="text-2xl font-semibold">Cloud UI</h1>
      <ul className="flex flex-col gap-2">
        {registry.items.map((item) => (
          <li key={item.name}>
            <a className="underline underline-offset-4" href={`/r/${item.name}.json`}>
              {item.name}
            </a>
            : {item.description}
          </li>
        ))}
      </ul>
    </main>
  )
}

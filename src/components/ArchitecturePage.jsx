import { architectureData } from "../data/garniData";

export default function ArchitecturePage() {
  return (
    <section className="space-y-10">
      <div className="grid items-center gap-6 rounded-3xl border border-stone-800 bg-stone-900/70 p-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Архитектура храма Гарни
          </h2>
          <p className="leading-relaxed text-stone-300">
            {architectureData.intro}
          </p>
        </div>
        <div className="lg:col-span-5">
          <img
            src={architectureData.mainImage}
            alt="Колонны храма Гарни"
            className="h-56 w-full rounded-2xl border border-stone-700 object-cover"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {architectureData.features.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-stone-800 bg-stone-900/70 p-6"
          >
            <h3 className="text-lg font-semibold text-amber-300">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-300">
              {item.text}
            </p>
          </article>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Что находится рядом с храмом
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {architectureData.nearby.map((place) => (
            <article
              key={place.title}
              className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/70"
            >
              <img
                src={place.image}
                alt={place.title}
                className="h-52 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white">
                  {place.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  {place.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const About = () => {
  return (
    <section className="py-24 px-6 lg:px-12 bg-background ">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[400px_1fr] gap-16">
          <div>
            <div className="w-100 h-100   rounded-full flex items-center justify-center">
              <img
                src="/kat-yeary.png"
                alt="Kat Yeary"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
          <div className="pt-1 max-w-xl">
            <h2 className="text-3xl md:text-4xl font-semibold leading-tight tracking-tight mb-8">
              Hi, I'm Kat.
            </h2>
            <p className="text-lg text-muted-foreground leading-tight mb-6">
              I'm a software architect and fullstack engineer with experience
              designing enterprise systems, integrations, migrations, and
              AI-enabled platforms.
            </p>
            <p className="text-lg text-muted-foreground leading-tight mb-6">
              I started this practice because most startups need architecture
              support, but can't justify a full-time software architect for a
              small team. At this stage of development, you and your team are
              making decisions fast, and risk compounds every time a tradeoff is
              made.
            </p>

            <p>
              <strong className="text-lg leading-tight font-medium">
                You need another set of eyes to stay on top of risk and weave
                necessary technical debt into your longterm strategy. Instead of
                becoming a set of hurdles, it can ground you as your velocity
                increases.
              </strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

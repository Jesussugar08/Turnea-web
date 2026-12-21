import { Link } from 'react-router-dom';
import { Ticket } from '../../components/Ticket';
import { Wordmark } from '../../components/Wordmark';
import { es } from '../../i18n/es';

export function HomePage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
      <div className="flex flex-col px-5 py-5 sm:px-10 lg:px-16 lg:py-8">
        <header className="flex items-center justify-between gap-4">
          <Wordmark className="text-3xl" />
          <Link
            to="/login"
            className="py-2 font-semibold text-primary underline-offset-4 hover:underline"
          >
            {es.auth.staffLink}
          </Link>
        </header>

        <main className="flex max-w-xl flex-1 flex-col justify-center py-12 lg:py-16">
          <h1 className="font-display text-6xl font-extrabold leading-[0.92] tracking-tight sm:text-7xl xl:text-8xl">
            {es.app.tagline}
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">{es.app.intro}</p>
          <div className="mt-8">
            <Link
              to="/reservar/sonrisa"
              className="inline-flex min-h-14 items-center rounded-btn bg-primary px-7 text-lg font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary-hover"
            >
              {es.app.demoCta}
            </Link>
          </div>
        </main>
      </div>

      <aside className="flex items-center justify-center overflow-hidden bg-primary px-6 py-14">
        <figure className="w-full max-w-xs">
          <Ticket
            className="-rotate-3"
            heading={es.app.sampleClinic}
            time="9:00 a. m."
            date={es.app.sampleDate}
            rows={[
              { label: es.booking.service, value: es.app.sampleService },
              { label: es.booking.doctor, value: es.app.sampleDoctor },
            ]}
          />
          <figcaption className="mt-8 text-center text-primary-foreground">
            {es.app.sampleCaption}
          </figcaption>
        </figure>
      </aside>
    </div>
  );
}

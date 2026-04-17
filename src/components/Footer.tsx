export function Footer() {
  return (
    <footer className="border-t border-surface-border mt-8 py-6 px-4">
      <div className="max-w-screen-2xl mx-auto space-y-3">
        {/* Source attribution */}
        <p className="text-text-secondary text-sm font-medium">
          Fuente:{' '}
          <a
            href="https://resultadoelectoral.onpe.gob.pe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-red hover:underline focus:outline-none focus:ring-2 focus:ring-brand-red rounded"
            aria-label="ONPE — resultadoelectoral.onpe.gob.pe (abre en nueva ventana)"
          >
            ONPE — resultadoelectoral.onpe.gob.pe
          </a>
        </p>

        {/* Legal disclaimers */}
        <ul className="text-text-secondary text-xs space-y-1 list-none">
          <li>
            ⚠ Este sitio{' '}
            <strong className="text-text-primary">no es una fuente oficial</strong>. Los datos son
            obtenidos automáticamente del portal de la ONPE.
          </li>
          <li>
            ⚠ Los resultados pueden ser{' '}
            <strong className="text-text-primary">corregidos o actualizados</strong> por la ONPE
            en cualquier momento.
          </li>
          <li>
            ⚠ Existe un{' '}
            <strong className="text-text-primary">desfase temporal de aproximadamente 5 minutos</strong>{' '}
            entre la publicación oficial y la actualización en este dashboard.
          </li>
          <li>
            ⚠ Este dashboard{' '}
            <strong className="text-text-primary">no es un conteo rápido ni una proyección</strong>.
            Muestra exclusivamente el cómputo oficial parcial publicado por la ONPE.
          </li>
        </ul>

        <p className="text-text-secondary text-xs pt-1">
          © 2026 Perurna. Datos de acceso público.
        </p>
      </div>
    </footer>
  );
}

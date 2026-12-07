import React from 'react';
import styles from '@/styles/about.module.css';

export function About() {
  return (
    <section className={styles.about}>
      <div className={styles.inner}>
        <p className={styles.kicker}>Acerca de mí</p>
        <h2 className={styles.head}>
          Contador de formación. <em>Creador de sistemas</em> por convicción.
        </h2>
        <div className={styles.grid}>
          <div className={styles.body}>
            <p>
              Soy Contador Público titulado y llevo más de cinco años en el área contable, tributaria y financiera. Esa base me enseñó a ver las empresas como sistemas: cada área depende de otra y un error pequeño en un punto se paga caro en el siguiente.
            </p>
            <p>
              Hoy dirijo y administro empresas que he creado o cofundado: Stakeholders, 11DIEZ, LectaIA y Mirentaya. Ahí me encargo del presupuesto, los proveedores, los clientes, los equipos y los informes para socios. Y cuando un proceso se traba, no busco qué herramienta comprar: construyo la que hace falta, desde un tablero hasta una plataforma completa.
            </p>
            <p>
              Trabajo bien en equipo, valoro el feedback y soy el primero en reconocer cuando no tengo la respuesta, pero también el primero en ponerme a encontrarla.
            </p>
          </div>
          <dl className={styles.side}>
            <div className={styles.stat}>
              <dt>Profesión</dt>
              <dd>Contador Público titulado</dd>
            </div>
            <div className={styles.stat}>
              <dt>Enfoque</dt>
              <dd>Dirección administrativa y sistemas</dd>
            </div>
            <div className={styles.stat}>
              <dt>Ubicación</dt>
              <dd>Medellín, Antioquia</dd>
            </div>
            <div className={styles.stat}>
              <dt>Formación</dt>
              <dd>Universidad Católica Luis Amigó</dd>
            </div>
          </dl>
        </div>
        <div className={styles.foot}>
          <span>Juan Vásquez · Contador Público</span>
          <a href="mailto:juanandresvm14@gmail.com">juanandresvm14@gmail.com</a>
        </div>
      </div>
    </section>
  );
}

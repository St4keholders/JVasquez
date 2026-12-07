import React from 'react';
import styles from '@/styles/about.module.css';
import { CV_PDF } from '@/data/hero';

export function About() {
  return (
    <section className={styles.about}>
      <div className={styles.inner}>
        <h2 className={styles.head}>Acerca de mí</h2>
        <div className={styles.grid}>
          <div className={styles.body}>
            <p>
              Me especializo en identificar cuellos de botella dentro de la cadena de valor de la empresa y en resolverlos a través de automatizaciones que eliminan el error humano y liberan carga operativa. Estar en el área contable, tributaria y financiera durante más de cinco años me permitió entender las empresas como sistemas interconectados, y de ahí viene lo que más disfruto: crear sistemas que hagan que la operación funcione en orden.
            </p>
            <p>
              Hoy llevo esa forma de trabajar a la parte administrativa y de dirección de los proyectos en los que participo, como Stakeholders, 11DIEZ, LectaIA y Mirentaya. Trabajo bien en equipo, valoro el feedback y soy el primero en reconocer cuando no tengo la respuesta, pero también el primero en ponerme a encontrarla.
            </p>
            <a className={styles.download} href={CV_PDF} download>
              Descargar hoja de vida (PDF)
            </a>
          </div>
          <dl className={styles.side}>
            <div className={styles.stat}>
              <dt>Profesión</dt>
              <dd>Contador Público titulado</dd>
            </div>
            <div className={styles.stat}>
              <dt>Enfoque</dt>
              <dd>Gestión administrativa y sistemas</dd>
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

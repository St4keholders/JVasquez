import React from 'react';
import styles from '@/styles/about.module.css';

export function About() {
  return (
    <section className={styles.about}>
      <div className={styles.inner}>
        <h2 className={styles.head}>Acerca de mí</h2>
        <div className={styles.grid}>
          <div className={styles.body}>
            <p>
              Me especializo en identificar cuellos de botella dentro de la cadena de valor de la empresa y en resolverlos a través de automatizaciones que eliminan el error humano y liberan carga operativa. Trabajo bien en equipo, valoro el feedback y soy el primero en reconocer cuando no tengo la respuesta, pero también el primero en ponerme a encontrarla. Estar en el área tributaria y financiera durante 5 años me permitió entender las empresas como sistemas interconectados.
            </p>
          </div>
          <dl className={styles.side}>
            <div className={styles.stat}>
              <dt>Profesión</dt>
              <dd>Contador Público</dd>
            </div>
            <div className={styles.stat}>
              <dt>Ubicación</dt>
              <dd>Medellín, Antioquia</dd>
            </div>
            <div className={styles.stat}>
              <dt>Formación</dt>
              <dd>Universidad Luis Amigó</dd>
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

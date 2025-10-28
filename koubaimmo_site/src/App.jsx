import React, {useState, useEffect} from 'react';
import logo from '../public/logo.png';

export default function App(){
  const [showIntro, setShowIntro] = useState(true);
  useEffect(()=> {
    const t = setTimeout(()=> setShowIntro(false), 2200);
    return ()=> clearTimeout(t);
  },[]);
  const listings = [
    {title: 'Villa moderne à El Biar', price: '45 000 000 DA', desc: '320 m² • 4 chambres • Vue dégagée'},
    {title: 'Bureau administratif à Hydra', price: '20 000 000 DA', desc: '120 m² • Haut standing • Accès facile'},
    {title: 'Appartement F4 à Dély Ibrahim', price: '12 500 000 DA', desc: '145 m² • Résidentiel • Calme'}
  ];
  return (
    <div className="page">
      {showIntro && (
        <div className="intro">
          <img src={logo} alt="Kouba Immo" className="intro-logo" />
        </div>
      )}
      <header className="header">
        <div className="brand">
          <img src={logo} alt="Kouba Immo" className="logo" />
          <div>
            <h1>Kouba Immo</h1>
            <p className="tag">L'excellence immobilière au cœur d'Alger</p>
          </div>
        </div>
        <a className="contact-cta" href="#contact">Contactez-nous</a>
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-text">
            <h2>Votre partenaire de confiance à El Biar</h2>
            <p>Villas de standing, appartements rénovés et locaux professionnels. Estimation gratuite.</p>
            <a href="#biens" className="btn">Découvrir nos biens</a>
          </div>
          <div className="hero-photo" aria-hidden="true"></div>
        </section>

        <section id="biens" className="listings">
          <h3>Biens en vedette</h3>
          <div className="cards">
            {listings.map((l, i)=> (
              <article className="card" key={i}>
                <div className="card-media" />
                <div className="card-body">
                  <h4>{l.title}</h4>
                  <p className="desc">{l.desc}</p>
                  <div className="price">{l.price}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <h3>Contact</h3>
          <p>Téléphone : 0555 55 39 70 / 0542 68 38 74</p>
          <p>Email : <a href="mailto:hamtanetewfik@gmail.com">hamtanetewfik@gmail.com</a></p>
          <form className="form" onSubmit={(e)=>{e.preventDefault(); alert('Formulaire simulé — envoi non configuré.')}}>
            <input placeholder="Nom complet" required/>
            <input placeholder="Téléphone" required/>
            <textarea placeholder="Message" rows="4"></textarea>
            <button className="btn" type="submit">Envoyer</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div>© Kouba Immo — El Biar, Alger</div>
      </footer>
    </div>
  )
}

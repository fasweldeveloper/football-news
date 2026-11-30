
import './App.css'

const App = () => {
  return (
    <div className="football">
      <header>
        <h1>SOKA AFRIKA</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#news">News</a>
          <a href="#scores">Scores</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <section className="headline" id="home">
        <p>AFRICAN FOOTBALL NEWS</p>
        <h2>Everything About Football in Africa</h2>
        <p>News, match updates and football stories.</p>
      </section>

      <section className="news" id="news">
        <h2>Latest Football News</h2>

        <div className="news-grid">
          <article className="news-card">
            <img src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600" alt="Football stadium"/>
            <div className="news-content">
              <span>PREMIER LEAGUE</span>
              <h3>Big Football Match Coming This Weekend</h3>
              <p>Football fans prepare for an exciting weekend.</p>
            </div>
          </article>

          <article className="news-card">
            <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600" alt="Football player"/>
            <div className="news-content">
              <span>AFRICAN FOOTBALL</span>
              <h3>African Players Making History</h3>
              <p>African football talent continues to grow.</p>
            </div>
          </article>

          <article className="news-card">
            <img src="https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=600" alt="Football field"/>
            <div className="news-content">
              <span>FOOTBALL NEWS</span>
              <h3>New Season Football Updates</h3>
              <p>Get the latest stories from the football world.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="scores" id="scores">
        <h2>Recent Match Scores</h2>

        <div className="match">
          <span>Arsenal</span>
          <strong>2 - 1</strong>
          <span>Chelsea</span>
        </div>

        <div className="match">
          <span>Barcelona</span>
          <strong>3 - 0</strong>
          <span>Valencia</span>
        </div>

        <div className="match">
          <span>Gor Mahia</span>
          <strong>1 - 1</strong>
          <span>AFC Leopards</span>
        </div>
      </section>

      <footer id="about">
        <h2>SOKA AFRIKA</h2>
        <p>Football news, scores and Kiswahili updates for Africa.</p>
        <p>© 2026 SOKA AFRIKA</p>
      </footer>
    </div>
  )
}

export default App

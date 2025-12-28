import Testimonials from './components/Testimonials'

function App() {
  return (
    <div className="min-h-screen">

      <Testimonials />

      <div className="credits">
        A challenge by
        <a
          href="https://www.greatfrontend.com/projects?ref=challenges"
          target="_blank"
          rel="noreferrer"
          className="ml-1"
        >GreatFrontEnd Projects</a>. Built by
        <a
          href="https://www.greatfrontend.com/u/femisowemimo"
          target="_blank"
          rel="noreferrer"
          className="ml-1"
        >Femi Sowemimo</a>.
      </div>
    </div>
  )
}

export default App

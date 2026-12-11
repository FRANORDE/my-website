import reactBitsLicense from '../licenses/reactbits-LICENSE.md?raw'
import octiconsLicense from '../licenses/octicons-LICENSE.md?raw'
import reactLicense from '../licenses/react-LICENSE.md?raw'
import reactRouterLicense from '../licenses/react-router-LICENSE.md?raw'
import motionLicense from '../licenses/motion-LICENSE.md?raw'

type LibraryNotice = {
  name: string
  url: string
  licenseText: string
}

// Components copied from React Bits that this site uses
const REACT_BITS_COMPONENTS = ['Tech Text', 'SpecularButton', 'JellyRadio']

// Runtime libraries bundled into the site (see "dependencies" in package.json)
const LIBRARIES: LibraryNotice[] = [
  {
    name: 'Motion',
    url: 'https://github.com/motiondivision/motion',
    licenseText: motionLicense,
  },
  {
    name: 'React and React DOM',
    url: 'https://github.com/facebook/react',
    licenseText: reactLicense,
  },
  {
    name: 'React Router (react-router-dom)',
    url: 'https://github.com/remix-run/react-router',
    licenseText: reactRouterLicense,
  },
]

export default function Licenses() {
  return (
    <div className="licenses-page">
      <title>FRANORDE - Licenses</title>
      <h2>Third-party notices</h2>
      <p>
        This website includes the following third-party software. The code
        written by me is licensed under the MIT License, see the{' '}
        <a
          href="https://github.com/FRANORDE/my-website/blob/main/LICENSE"
          target="_blank"
          rel="noreferrer"
        >
          repository
        </a>
        .
      </p>

      <article>
        <h3>React Bits</h3>
        <p>
          Animated components from{' '}
          <a href="https://reactbits.dev/" target="_blank" rel="noreferrer">
            React Bits
          </a>{' '}
          by David Haz, licensed under MIT + Commons Clause. Components used:{' '}
          {REACT_BITS_COMPONENTS.join(', ')}.
        </p>
        <pre className="license-text">{reactBitsLicense}</pre>
      </article>

      <article>
        <h3>Octicons (GitHub)</h3>
        <p>
          The GitHub mark (Invertocat){' '}
          <a
            href="https://primer.style/octicons/icon/mark-github-16/"
            target="_blank"
            rel="noreferrer"
          >
            mark-github-16
          </a>{' '}
          from{' '}
          <a href="https://github.com/primer/octicons" target="_blank" rel="noreferrer">
            GitHub Octicons
          </a>{' '}
          is copyright GitHub, Inc. and licensed under the MIT License. It is used
          at its original 16×16 px size as the GitHub link in the Projects page.
          GitHub and the Invertocat are trademarks of GitHub, Inc.; no
          endorsement is implied.
        </p>
        <pre className="license-text">{octiconsLicense}</pre>
      </article>

      <article>
        <h3>Runtime libraries</h3>
        <p>
          These packages are bundled into the site and are licensed under the
          MIT License. The full license texts are included below.
        </p>
        {LIBRARIES.map((lib) => (
          <section key={lib.name}>
            <h4>
              <a href={lib.url} target="_blank" rel="noreferrer">
                {lib.name}
              </a>
            </h4>
            <pre className="license-text">{lib.licenseText}</pre>
          </section>
        ))}
      </article>

      <article>
        <h3>Build tools</h3>
        <p>
          Vite (MIT), TypeScript (Apache-2.0), oxlint (MIT) and
          @vitejs/plugin-react (MIT) are used only during development and are
          not bundled into the distributed site. Their licenses are included in
          their respective packages.
        </p>
      </article>
    </div>
  )
}

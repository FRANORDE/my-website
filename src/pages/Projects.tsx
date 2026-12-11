import { useEffect, useState, type MouseEvent } from 'react'
import SpecularButton from '../components/reactbits/SpecularButton'
import downloadIcon from '../assets/download-icon.svg'
import webIcon from '../assets/web-icon.svg'

type ProjectCardProps = {
  name: string
  description: string
  repo: string // format: "owner/repo"
  site: string
  assetPattern: RegExp
}

// Add new projects here
const projects: ProjectCardProps[] = [
  {
    name: 'WaveR',
    description: 'Local music player.',
    repo: 'FRANORDE/WaveR',
    // Placeholder: live once the domain and the subdomain are set up
    site: 'https://waver.franorde.org',
    assetPattern: /^WaveR-Setup-.*\.exe$/,
  },
]

function openInNewTab(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer')
}

function handleMiddleClick(event: MouseEvent<HTMLButtonElement>, url: string) {
  if (event.button === 1) openInNewTab(url)
}

function preventMiddleClickScroll(event: MouseEvent<HTMLButtonElement>) {
  // Stop the browser's autoscroll cursor on middle click
  if (event.button === 1) event.preventDefault()
}

function ProjectCard({
  name,
  description,
  repo,
  site,
  assetPattern,
}: ProjectCardProps) {
  // Fallback: the releases page, replaced by the direct download once found
  const [href, setHref] = useState(`https://github.com/${repo}/releases/latest`)

  useEffect(() => {
    async function loadLatest() {
      try {
        const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`)
        if (!res.ok) return // keep the fallback link
        const release = await res.json()
        const asset = release.assets.find((a: { name: string }) => assetPattern.test(a.name))
        if (asset) setHref(asset.browser_download_url)
      } catch {
        // network error: keep the fallback link
      }
    }
    loadLatest()
  }, [repo, assetPattern])

  const handleDownload = () => {
    // GitHub serves release assets as attachments, so the page stays put
    window.location.href = href
  }

  const repoUrl = `https://github.com/${repo}`

  return (
    <article>
      <title>FRANORDE - Projects</title>
      <h3>{name}</h3>
      <p>{description}</p>
      <div className="project-actions">
        <SpecularButton
          size="md"
          radius={8}
          tint="#7c9cff"
          tintOpacity={1}
          textColor="#0f1115"
          lineColor="#ffffff"
          baseColor="#5f7fe0"
          intensity={1}
          idleIntensity={0.35}
          shineSize={12}
          shineFade={40}
          thickness={1.2}
          glow={1}
          aria-label={`Download ${name}`}
          onClick={handleDownload}
          style={{ fontWeight: 600 }}
        >
          <img
            src={downloadIcon}
            alt=""
            aria-hidden="true"
            width={16}
            height={16}
          />
          Download
        </SpecularButton>
        <SpecularButton
          size="md"
          radius={8}
          tint="#7c9cff"
          tintOpacity={0.12}
          textColor="#e6e8ee"
          lineColor="#7c9cff"
          baseColor="#3a4050"
          intensity={1}
          idleIntensity={0.35}
          shineSize={12}
          shineFade={40}
          thickness={1.2}
          glow={1}
          aria-label={`Visit ${name} page`}
          className="visit-link"
          onClick={() => openInNewTab(site)}
          onAuxClick={(event) => handleMiddleClick(event, site)}
          onMouseDown={preventMiddleClickScroll}
        >
          <img
            src={webIcon}
            alt=""
            aria-hidden="true"
            width={16}
            height={16}
          />
          Visit page
        </SpecularButton>
        <SpecularButton
          size="md"
          radius={8}
          tint="#7c9cff"
          tintOpacity={0.12}
          textColor="#e6e8ee"
          lineColor="#7c9cff"
          baseColor="#3a4050"
          intensity={1}
          idleIntensity={0.35}
          shineSize={12}
          shineFade={40}
          thickness={1.2}
          glow={1}
          aria-label={`Open ${name} on GitHub`}
          className="github-link"
          onClick={() => openInNewTab(repoUrl)}
          onAuxClick={(event) => handleMiddleClick(event, repoUrl)}
          onMouseDown={preventMiddleClickScroll}
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="#ffffff"
          >
            <path d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656" />
          </svg>
          GitHub
        </SpecularButton>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <>
      <h2>Projects</h2>
      {projects.map((p) => (
        <ProjectCard key={p.repo} {...p} />
      ))}
    </>
  )
}
